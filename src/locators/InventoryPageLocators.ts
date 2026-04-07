export class InventoryPageLocators {
    static readonly inventoryTitle = '.title';
    static readonly burgerMenu = '#react-burger-menu-btn';
    static readonly logoutLink = '#logout_sidebar_link';
    static readonly resetAppStateLink = '#reset_sidebar_link';
    static readonly cartBadge = '.shopping_cart_badge';
    static readonly cartIcon = '.shopping_cart_link';
    static readonly sortDropdown = '[data-test="product-sort-container"]';
    static readonly inventoryItems = '.inventory_item';
    static readonly inventoryItemNames = '.inventory_item_name';
    static readonly inventoryItemImages = '.inventory_item_img img';
    static readonly addToCartButton = (itemName: string) =>
        `[data-test="add-to-cart-${itemName.toLowerCase().replace(/[\s()\.]/g, '-').replace(/-+/g, '-').replace(/-$/, '')}"]`;
    static readonly removeButton = (itemName: string) =>
        `[data-test="remove-${itemName.toLowerCase().replace(/[\s()\.]/g, '-').replace(/-+/g, '-').replace(/-$/, '')}"]`;
    static readonly firstProductName = '.inventory_item_name:first-of-type';
    static readonly firstProductPrice = '.inventory_item_price';
}
