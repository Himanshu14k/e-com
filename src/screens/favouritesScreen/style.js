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
    },
    headerTitle: {
        fontSize: adjustedFontSize(20),
        fontWeight: '700',
        color: colors.textPrimary,
    },
    backButton: {
        padding: 4,
    },
    filterContainer: {
        backgroundColor: colors.white,
        paddingHorizontal: widthToDp(5),
        paddingBottom: heightToDp(2),
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: heightToDp(5.5),
        marginBottom: 12,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: adjustedFontSize(14),
        color: colors.textPrimary,
        padding: 0,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    dropdown: {
        height: heightToDp(5.5),
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 12,
        width: widthToDp(50),
    },
    autoScrollBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: heightToDp(5.5),
        width: widthToDp(35),
        justifyContent: 'center',
    },
    autoScrollActive: {
        backgroundColor: colors.primary,
    },
    autoScrollText: {
        fontSize: adjustedFontSize(12),
        fontWeight: '600',
        color: colors.primary,
        marginLeft: 4,
    },
    autoScrollTextActive: {
        color: colors.white,
    },
    listContent: {
        padding: widthToDp(5),
        paddingBottom: heightToDp(10),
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
});

export default styles;
