import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import {
  adjustedFontSize,
  heightToDp,
  widthToDp,
} from '../../helper/responsiveDesign';

export const styles = StyleSheet.create({
  container1: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container2: {
    flexDirection: 'row',
    alignItems: 'center',
    height: Platform.OS === 'ios' ? heightToDp(11) : heightToDp(8),
    backgroundColor: colors.white,
    paddingHorizontal: widthToDp(5),
    paddingTop: Platform.OS === 'ios' ? heightToDp(4) : 0,
    zIndex: 20,
  },
  title1: {
    flex: 1,
    fontSize: adjustedFontSize(22),
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthToDp(5),
    paddingVertical: heightToDp(1.5),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    zIndex: 10,
  },
  container3: {
    width: '48%',
  },
  dropdown: {
    paddingHorizontal: widthToDp(3),
    height: heightToDp(5),
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title2: {
    fontSize: adjustedFontSize(12),
    fontWeight: '600',
    color: colors.textPrimary,
  },
  container4: {
    marginTop: heightToDp(1.5),
    marginHorizontal: widthToDp(5),
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthToDp(3),
    height: heightToDp(5.5),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: { elevation: 2 },
    }),
  },
  input: {
    flex: 1,
    height: heightToDp(6),
    fontSize: adjustedFontSize(14),
    fontWeight: '500',
    color: colors.textPrimary,
  },
  spacer1: {
    height: heightToDp(2),
  },
  spacer2: {
    height: heightToDp(2),
  },
  container5: {
    flex: 1,
    paddingHorizontal: widthToDp(5),
  },
  title3: {
    color: colors.textPrimary,
    fontSize: adjustedFontSize(14),
    fontWeight: '700',
    paddingVertical: heightToDp(1),
    paddingHorizontal: widthToDp(2),
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  list1: {
    paddingBottom: heightToDp(10),
  },
  container6: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: widthToDp(3),
    marginBottom: heightToDp(1.5),
    borderWidth: 1,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
      },
      android: { elevation: 3 },
    }),
  },
  container7: {
    width: widthToDp(22),
    height: widthToDp(22),
    backgroundColor: colors.imageBg,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  img1: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  container8: {
    flex: 1,
    marginLeft: widthToDp(4),
    justifyContent: 'space-between',
  },
  title4: {
    fontSize: adjustedFontSize(15),
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: heightToDp(0.5),
  },
  title5: {
    fontSize: adjustedFontSize(12),
    color: colors.textSecondary,
    lineHeight: adjustedFontSize(16),
  },
  container9: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: heightToDp(5),
  },
  title6: {
    fontSize: adjustedFontSize(16),
    color: colors.textSecondary,
    fontWeight: '500',
  },
  footer: {
    paddingVertical: heightToDp(2),
    alignItems: 'center',
  },
});

export default styles;
