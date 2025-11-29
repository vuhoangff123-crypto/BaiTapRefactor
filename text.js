// Bảng cấu hình giảm giá theo loại sản phẩm
const DISCOUNT_BY_TYPE = {
  electronics: 0.10,
  clothing: 0.20,
  food: 0.05,
};

// Các mức giảm cố định
const BULK_DISCOUNT_THRESHOLD = 10;
const BULK_DISCOUNT_VALUE = 5;
const MEMBER_DISCOUNT = 10;

// Hàm tính giảm giá theo loại
function getTypeDiscount(type, price) {
  const rate = DISCOUNT_BY_TYPE[type] || 0;
  return price * rate;
}

function calculatePrice(product) {
  let price = product.price;

  // Giảm giá theo loại
  price -= getTypeDiscount(product.type, price);

  // Giảm do mua số lượng nhiều
  if (product.quantity > BULK_DISCOUNT_THRESHOLD) {
    price -= BULK_DISCOUNT_VALUE;
  }

  // Giảm cho hội viên
  if (product.isMember) {
    price -= MEMBER_DISCOUNT;
  }

  return price;
}
console.log(
  calculatePrice({
    price: 100,
    type: "electronics",
    quantity: 12,
    isMember: true
  })
);
