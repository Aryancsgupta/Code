import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

let passport = null;

const getPassport = () => {
  if (passport) return passport;

  import('passport').then((passportModule) => {
    passport = passportModule.default;
  }).catch(() => {
    return null;
  });

  return passport;
};

const passportAuth = (strategy) => {
  return async (req, res, next) => {
    const passportModule = await import('passport');
    const pass = passportModule.default;
    pass.use(strategy);
    pass.serializeUser((user, done) => done(null, user.id));
    pass.deserializeUser(async (id, done) => {
      try {
        const user = await User.findById(id);
        done(null, user);
      } catch (error) {
        done(error, null);
      }
    });
    pass.authenticate(strategy, { session: false })(req, res, next);
  };
};

let googleStrategyInstance = null;
let linkedinStrategyInstance = null;

const getGoogleStrategy = async () => {
  if (googleStrategyInstance) return googleStrategyInstance;

  const { Strategy: GoogleStrategy } = await import('passport-google-oauth20');

  googleStrategyInstance = new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: '/api/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          return done(null, user);
        }

        user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
          user.googleId = profile.id;
          await user.save();
          return done(null, user);
        }

        const newUser = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
          avatar: profile.photos[0]?.value || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png',
        });

        done(null, newUser);
      } catch (error) {
        done(error, null);
      }
    }
  );

  return googleStrategyInstance;
};

const getLinkedInStrategy = async () => {
  if (linkedinStrategyInstance) return linkedinStrategyInstance;

  const { Strategy: LinkedInStrategy } = await import('passport-linkedin-oauth2');

  linkedinStrategyInstance = new LinkedInStrategy(
    {
      clientID: process.env.LINKEDIN_CLIENT_ID,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
      callbackURL: '/api/auth/linkedin/callback',
      scope: ['openid', 'profile', 'email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ linkedinId: profile.id });

        if (user) {
          return done(null, user);
        }

        user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
          user.linkedinId = profile.id;
          await user.save();
          return done(null, user);
        }

        const newUser = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          linkedinId: profile.id,
          avatar: profile.photos[0]?.value || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png',
        });

        done(null, newUser);
      } catch (error) {
        done(error, null);
      }
    }
  );

  return linkedinStrategyInstance;
};

export const googleAuth = async (req, res, next) => {
  try {
    const GoogleStrategy = (await import('passport-google-oauth20')).Strategy;
    const passportModule = await import('passport');
    const pass = passportModule.default;

    pass.serializeUser((user, done) => done(null, user.id));
    pass.deserializeUser(async (id, done) => {
      try {
        const user = await User.findById(id);
        done(null, user);
      } catch (error) {
        done(error, null);
      }
    });

    const strategy = await getGoogleStrategy();
    pass.use(strategy);

    pass.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
  } catch (error) {
    next(error);
  }
};

export const googleCallback = async (req, res, next) => {
  try {
    const passportModule = await import('passport');
    const pass = passportModule.default;

    const strategy = await getGoogleStrategy();
    pass.use(strategy);

    pass.authenticate('google', { failureRedirect: '/login', session: false }, (err, user, info) => {
      if (err || !user) {
        return res.status(401).json({ message: 'Authentication failed' });
      }

      const token = generateToken(user._id);

      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        linkedin: user.linkedin || '',
        github: user.github || '',
        leetcode: user.leetcode || '',
        favorites: user.favorites || [],
        token,
      });
    })(req, res, next);
  } catch (error) {
    next(error);
  }
};

export const linkedinAuth = async (req, res, next) => {
  try {
    const passportModule = await import('passport');
    const pass = passportModule.default;

    pass.serializeUser((user, done) => done(null, user.id));
    pass.deserializeUser(async (id, done) => {
      try {
        const user = await User.findById(id);
        done(null, user);
      } catch (error) {
        done(error, null);
      }
    });

    const strategy = await getLinkedInStrategy();
    pass.use(strategy);

    pass.authenticate('linkedin', { scope: ['openid', 'profile', 'email'] })(req, res, next);
  } catch (error) {
    next(error);
  }
};

export const linkedinCallback = async (req, res, next) => {
  try {
    const passportModule = await import('passport');
    const pass = passportModule.default;

    const strategy = await getLinkedInStrategy();
    pass.use(strategy);

    pass.authenticate('linkedin', { failureRedirect: '/login', session: false }, (err, user, info) => {
      if (err || !user) {
        return res.status(401).json({ message: 'Authentication failed' });
      }

      const token = generateToken(user._id);

      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        linkedin: user.linkedin || '',
        github: user.github || '',
        leetcode: user.leetcode || '',
        favorites: user.favorites || [],
        token,
      });
    })(req, res, next);
  } catch (error) {
    next(error);
  }
};