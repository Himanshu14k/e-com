import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';
import { adjustedFontSize } from '../../../helper/responsiveDesign';

const StarRating = ({ rating }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(
            <Text key={i} style={{ color: i <= Math.round(rating) ? '#FBBF24' : '#E2E8F0', fontSize: 14 }}>
                ★
            </Text>
        );
    }
    return <View style={{ flexDirection: 'row' }}>{stars}</View>;
};

const ReviewItem = ({ review }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.reviewer}>{review.reviewerName}</Text>
                <StarRating rating={review.rating} />
            </View>
            <Text style={styles.date}>{new Date(review.date).toLocaleDateString()}</Text>
            <Text style={styles.comment}>{review.comment}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        padding: 15,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    reviewer: {
        fontSize: adjustedFontSize(14),
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    date: {
        fontSize: adjustedFontSize(11),
        color: colors.textSecondary,
        marginBottom: 8,
    },
    comment: {
        fontSize: adjustedFontSize(13),
        color: colors.textSecondary,
        lineHeight: 18,
    },
});

export default ReviewItem;
