import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../constants/colors';
import {
    adjustedFontSize,
    heightToDp,
    widthToDp,
} from '../../helper/responsiveDesign';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: widthToDp(5),
        paddingVertical: heightToDp(2),
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: adjustedFontSize(20),
        fontWeight: '700',
        color: colors.textPrimary,
    },
    backButton: {
        padding: 4,
    },
    listContent: {
        padding: widthToDp(5),
        paddingBottom: heightToDp(20),
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: heightToDp(10),
    },
    emptyText: {
        fontSize: adjustedFontSize(16),
        color: colors.textSecondary,
        marginTop: 10,
    },
    summaryContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.white,
        padding: widthToDp(5),
        paddingBottom: Platform.OS === 'ios' ? heightToDp(4) : heightToDp(2),
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: adjustedFontSize(14),
        color: colors.textSecondary,
    },
    summaryValue: {
        fontSize: adjustedFontSize(14),
        color: colors.textPrimary,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 12,
    },
    totalLabel: {
        fontSize: adjustedFontSize(18),
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    totalValue: {
        fontSize: adjustedFontSize(18),
        fontWeight: 'bold',
        color: colors.primary,
    },
    checkoutButton: {
        backgroundColor: colors.primary,
        height: heightToDp(7),
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
    },
    checkoutText: {
        color: colors.white,
        fontSize: adjustedFontSize(16),
        fontWeight: 'bold',
    },
});

export default styles;
