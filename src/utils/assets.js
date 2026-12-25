// Lấy đường dẫn ảnh trong thư mục public/images (hoạt động cả khi deploy vào thư mục con)
export const imgUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`
