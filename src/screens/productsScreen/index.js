import React, { useCallback } from 'react';
import { Text, TextInput, View, SectionList, ActivityIndicator, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Dropdown } from 'react-native-element-dropdown';
import { colors } from '../../constants/colors';
import styles from './style';
import { useProducts } from './hooks/useProducts';
import { ProductItem } from './components/ProductItem';
import { constants } from '../../constants/apiConstants';
import { ShoppingCart, Heart, Search } from 'lucide-react-native';

const ProductsScreen = () => {
  const navigation = useNavigation();
  const {
    search,
    selectedCategory,
    categories,
    sortOptions,
    sortBy,
    order,
    sections,
    searchedSection,
    loading,
    selectedProductList,
    cartCount,
    favCount,
    handleSearchChange,
    handleCategoryChange,
    handleSortChange,
    fetchMoreData,
  } = useProducts();

  const listRef = React.useRef(null);
  const prevLength = React.useRef(0);
// console.log("dsfsdfds", sections);

  React.useEffect(() => {
    // Basic auto-scrolling logic: when more products are loaded (in multiples of 10),
    // scroll to the first item of the new batch.
    const currentLength = sections.reduce((acc, sec) => acc + sec.data.length, 0);
    if (currentLength > prevLength.current && prevLength.current > 0) {
      // Small delay to ensure render is done
      setTimeout(() => {
        listRef.current?.scrollToLocation({
          sectionIndex: sections.findIndex(sec => sec.data.length > 0),
          itemIndex: prevLength.current,
          animated: true,
        });
      }, 500);
    }
    prevLength.current = currentLength;
  }, [sections]);

  const _renderSectionHeader = useCallback(({ section: { title } }) => (
    <Text style={styles.title3}>{title}</Text>
  ), []);

  const _renderItem = useCallback(({ item }) => (
    <ProductItem item={item} />
  ), []);

  const _renderItemSelected = useCallback(({ item }) => (
    <ProductItem item={item} />
  ), []);

  const _renderItemSeprator = useCallback(() => <View style={styles.spacer2} />, []);

  const _renderFooter = useCallback(() => loading ? (
    <View style={styles.footer}>
      <ActivityIndicator size="large" />
    </View>
  ) : null, [loading]);

  return (
    <SafeAreaView style={styles.container1}>
      <View style={styles.container2}>
        <Text style={styles.title1}>Products</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15 }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <ShoppingCart size={24} color={colors.textPrimary} />
            {cartCount > 0 && (
              <View style={{
                backgroundColor: colors.primary,
                borderRadius: 10,
                minWidth: 18,
                height: 18,
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                top: -5,
                right: -8,
                paddingHorizontal: 4
              }}>
                <Text style={{ color: colors.white, fontSize: 10, fontWeight: 'bold' }}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Favourites')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <Heart size={24} color="#EF4444" fill={favCount > 0 ? "#EF4444" : "none"} />
            {favCount > 0 && (
              <View style={{
                backgroundColor: '#EF4444',
                borderRadius: 10,
                minWidth: 18,
                height: 18,
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                top: -5,
                right: -8,
                paddingHorizontal: 4
              }}>
                <Text style={{ color: colors.white, fontSize: 10, fontWeight: 'bold' }}>{favCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.filterRow}>
        <View style={styles.container3}>
          <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.title2}
            selectedTextStyle={styles.title2}
            selectedTextProps={{ numberOfLines: 1 }}
            data={categories}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={'Category'}
            value={selectedCategory}
            onChange={handleCategoryChange}
          />
        </View>
        <View style={styles.container3}>
          <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.title2}
            selectedTextStyle={styles.title2}
            data={sortOptions}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={'Sort By'}
            value={`${sortBy}-${order}`}
            onChange={handleSortChange}
          />
        </View>
      </View>

      <View style={styles.container4}>
        <Search size={20} color={colors.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search Products..."
          placeholderTextColor={colors.textSecondary}
          value={search}
          style={styles.input}
          onChangeText={handleSearchChange}
        />
      </View>
      <View style={styles.spacer1} />
      {selectedCategory !== 'all' ? (
        <View style={styles.container5}>
          <Text style={styles.title3}>{selectedCategory}</Text>
          <FlatList
            data={selectedProductList?.products}
            contentContainerStyle={styles.list1}
            showsVerticalScrollIndicator={false}
            renderItem={_renderItemSelected}
            keyExtractor={item => item.id.toString()}
          />
        </View>
      ) : search?.length > 0 ? (
        searchedSection.length !== 0 ? (
          <View style={styles.container5}>
            <SectionList
              sections={searchedSection}
              keyExtractor={item => item?.id?.toString()}
              renderItem={_renderItem}
              contentContainerStyle={styles.list1}
              renderSectionHeader={_renderSectionHeader}
              onEndReachedThreshold={0.8}
              showsVerticalScrollIndicator={false}
            />
          </View>
        ) : (
          <View style={styles.container9}>
            <Text style={styles.title6}>{constants?.NoData}</Text>
          </View>
        )
      ) : (
        <View style={styles.container5}>
          <SectionList
            ref={listRef}
            sections={sections}
            keyExtractor={item => item?.id?.toString()}
            renderItem={_renderItem}
            contentContainerStyle={styles.list1}
            renderSectionHeader={_renderSectionHeader}
            onEndReachedThreshold={0.8}
            onEndReached={fetchMoreData}
            ListFooterComponent={_renderFooter}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </SafeAreaView>
  );
};


export default ProductsScreen;
