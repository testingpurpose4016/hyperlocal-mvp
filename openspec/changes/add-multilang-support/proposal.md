## Why
AmarApp needs multi-language support to serve a diverse community with users who speak different languages. This will increase accessibility and user engagement from non-English speakers, expand the platform's reach, and improve inclusivity.

## What Changes
- Add internationalization (i18n) framework to the application
- Create language-specific translation files
- Implement language detection and selection mechanisms
- Add language preference to user profiles
- Update UI components to display translated content
- **BREAKING**: Existing hardcoded strings will be replaced with translation keys

## Impact
- Affected specs: ui (new capability for internationalization)
- Affected code: All UI components, App.tsx, user profile management
- New dependencies: i18n library (i18next or React Intl)