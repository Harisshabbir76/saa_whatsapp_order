// routes/googleAuth.js
const express = require('express');
const axios = require('axios');
const User = require('../models/User');
const { genAccessToken, genRefreshToken } = require('../utils/jwt');

const router = express.Router();

// STEP 1 — Redirect user to Google Login
router.get('/google', (req, res) => {
  try {
    const redirectUrl =
      `https://accounts.google.com/o/oauth2/v2/auth` +
      `?client_id=${process.env.GOOGLE_CLIENT_ID}` +
      `&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}` +
      `&response_type=code` +
      `&scope=profile email` +
      `&access_type=offline` +
      `&prompt=consent`;

    console.log('Initiating Google OAuth flow...');
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('Google OAuth initiation error:', error);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=oauth_init_failed`);
  }
});

// STEP 2 — Google redirects user here with "code"
router.get('/google/callback', async (req, res) => {
  const code = req.query.code;
  const error = req.query.error;

  // Handle OAuth errors from Google
  if (error) {
    console.error('Google OAuth error:', error);
    return res.redirect(`${process.env.FRONTEND_URL}/login?error=google_oauth_denied`);
  }

  if (!code) {
    console.error('No authorization code received from Google');
    return res.redirect(`${process.env.FRONTEND_URL}/login?error=no_auth_code`);
  }

  try {
    console.log('Exchanging authorization code for access token...');

    // Exchange "code" for access token
    const tokenRes = await axios.post(
      'https://oauth2.googleapis.com/token',
      new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: 'authorization_code',
        code,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    const { access_token, expires_in, token_type } = tokenRes.data;

    if (!access_token) {
      throw new Error('No access token received from Google');
    }

    console.log('Successfully obtained access token from Google');

    // Get user profile from Google
    const userRes = await axios.get(
      'https://www.googleapis.com/oauth2/v1/userinfo',
      {
        headers: {
          Authorization: `${token_type} ${access_token}`
        },
        params: {
          alt: 'json'
        }
      }
    );

    const googleUser = userRes.data;
    
    if (!googleUser.email || !googleUser.id) {
      throw new Error('Invalid user data from Google - missing email or ID');
    }

    console.log(`Google user data received: ${googleUser.email}, ${googleUser.name}`);

    // Check if user already exists by googleId or email
    let user = await User.findOne({ 
      $or: [
        { googleId: googleUser.id },
        { email: googleUser.email.toLowerCase() }
      ] 
    });

    let isNewUser = false;
    let accountLinked = false;

    if (!user) {
      // NEW USER REGISTRATION via Google
      user = new User({
        name: googleUser.name || googleUser.email.split('@')[0],
        email: googleUser.email.toLowerCase(),
        password: null,
        googleId: googleUser.id,
        avatar: googleUser.picture,
        authProvider: 'google',
        // Set default plan for new Google users
        plan: {
          active: true, // Auto-activate Google users
          planType: 'free'
        }
      });
      
      await user.save();
      isNewUser = true;
      console.log(`✅ New user registered via Google: ${googleUser.email}`);
      
    } else if (user.googleId && user.googleId !== googleUser.id) {
      // Google ID mismatch - potential security issue
      throw new Error('Google account mismatch - different Google account for existing email');
      
    } else if (!user.googleId) {
      // Existing email user (registered with password) - link Google account to existing account
      user.googleId = googleUser.id;
      user.avatar = googleUser.picture;
      user.authProvider = 'google';
      
      // Update name if not already set or if Google provides a better one
      if ((!user.name || user.name.trim() === '') && googleUser.name) {
        user.name = googleUser.name;
      }
      
      await user.save();
      accountLinked = true;
      console.log(`✅ Linked Google account to existing user: ${googleUser.email}`);
      
    } else {
      // Existing Google user - normal login
      console.log(`✅ Existing Google user logged in: ${googleUser.email}`);
    }

    // Generate JWT tokens
    const access = genAccessToken(user);
    const refresh = genRefreshToken(user);
    
    // Update refresh token in database
    user.refreshToken = refresh;
    await user.save();

    console.log(`✅ Authentication successful for: ${googleUser.email}`);
    console.log(`   - New User: ${isNewUser}`);
    console.log(`   - Account Linked: ${accountLinked}`);

    // Redirect to frontend with tokens in URL
    const redirectUrl = new URL(`${process.env.FRONTEND_URL}/auth/google-success`);
    redirectUrl.searchParams.set('access', access);
    redirectUrl.searchParams.set('refresh', refresh);
    
    // Add additional info for frontend
    if (isNewUser) {
      redirectUrl.searchParams.set('newUser', 'true');
    }
    if (accountLinked) {
      redirectUrl.searchParams.set('accountLinked', 'true');
    }

    res.redirect(redirectUrl.toString());

  } catch (err) {
    console.error('❌ Google OAuth error:', err.response?.data || err.message);
    
    let errorMessage = 'google_auth_failed';
    
    // Specific error handling
    if (err.response?.data?.error === 'invalid_grant') {
      errorMessage = 'invalid_auth_code';
    } else if (err.message.includes('Google account mismatch')) {
      errorMessage = 'account_mismatch';
    } else if (err.response?.status === 400) {
      errorMessage = 'invalid_request';
    }
    
    res.redirect(`${process.env.FRONTEND_URL}/login?error=${errorMessage}`);
  }
});

// Optional: Route to unlink Google account (for users who want to switch to password)
router.post('/unlink-google', async (req, res) => {
  try {
    const { userId } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.authProvider === 'google' && !user.password) {
      return res.status(400).json({ 
        message: 'Cannot unlink Google account without setting a password first' 
      });
    }

    user.googleId = null;
    user.authProvider = 'local';
    await user.save();

    res.json({ message: 'Google account unlinked successfully' });
  } catch (error) {
    console.error('Unlink Google error:', error);
    res.status(500).json({ message: 'Failed to unlink Google account' });
  }
});

// Optional: Check if user can use Google OAuth (for frontend)
router.get('/check-google-user/:email', async (req, res) => {
  try {
    const { email } = req.params;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.json({ canUseGoogle: true }); // New user can use Google
    }
    
    // Existing user can use Google if:
    // - They already have Google linked, OR
    // - They don't have a password set (shouldn't happen but just in case)
    const canUseGoogle = user.authProvider === 'google' || !user.password;
    
    res.json({ 
      canUseGoogle,
      authProvider: user.authProvider 
    });
  } catch (error) {
    console.error('Check Google user error:', error);
    res.status(500).json({ message: 'Error checking user' });
  }
});

module.exports = router;