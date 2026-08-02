import colors from './src/theme/colors.js'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        accent: colors.accent,
        'primary-button': colors.primaryButton,
        'secondary-button': colors.secondaryButton,
        danger: colors.danger,
        success: colors.success,
        warning: colors.warning,
        info: colors.info,
        'primary-text': colors.primaryText,
        'secondary-text': colors.secondaryText,
        'muted-text': colors.mutedText,
        border: colors.border,
        divider: colors.divider,
        'card-border': colors.cardBorder,
        header: colors.header,
        navigation: colors.navigation,
        'bottom-navigation': colors.bottomNavigation,
        'active-icon': colors.activeIcon,
        'inactive-icon': colors.inactiveIcon,
        'input-border': colors.inputBorder,
        'input-focus': colors.inputFocus,
        'avatar-border': colors.avatarBorder,
        'skeleton-base': colors.skeletonColors.base,
        'skeleton-highlight': colors.skeletonColors.highlight,
      },
      boxShadow: {
        card: `0 18px 48px ${colors.cardShadow}`,
      },
    },
  },
  plugins: [],
}
