// src/theme.ts
import { createTheme } from '@mui/material/styles';
import { grey } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    mode: 'light', // Chế độ sáng
    primary: {
      main: '#1976d2', // Màu chính của theme
    },
    secondary: {
      main: '#dc004e', // Màu phụ của theme
    },
    background: {
      default: '#f5f5f5', // Màu nền mặc định
    },
    text: {
      primary: grey[900], // Màu văn bản chính
      secondary: grey[600], // Màu văn bản phụ
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
  // components: {
  //   MuiButton: {
  //     styleOverrides: {
  //       root: {
  //         borderRadius: 0, // Đổi kiểu dáng nút thành phẳng
  //         boxShadow: 'none', // Loại bỏ bóng của nút
  //         textTransform: 'none', // Loại bỏ việc chuyển đổi chữ hoa
  //         '&:hover': {
  //           boxShadow: 'none', // Loại bỏ bóng khi hover
  //         },
  //       },
  //     },
  //   },
  //   MuiTextField: {
  //     styleOverrides: {
  //       root: {
  //         borderRadius: 0, // Đổi kiểu dáng ô nhập liệu thành phẳng
  //         backgroundColor: '#fff', // Màu nền của ô nhập liệu
  //         '& .MuiInputBase-root': {
  //           borderRadius: 0, // Đổi kiểu dáng thành phẳng
  //           backgroundColor: '#fff', // Màu nền của ô nhập liệu
  //         },
  //         '& .MuiOutlinedInput-root': {
  //           '& fieldset': {
  //             borderRadius: 0, // Đổi kiểu dáng viền thành phẳng
  //           },
  //         },
  //       },
  //     },
  //   },
  //   MuiCheckbox: {
  //     styleOverrides: {
  //       root: {
  //         color: grey[600], // Màu của checkbox
  //         '&.Mui-checked': {
  //           color: '#1976d2', // Màu khi được chọn
  //         },
  //         '& .MuiIconButton-root': {
  //           borderRadius: 0, // Đổi kiểu dáng checkbox thành phẳng
  //           boxShadow: 'none', // Loại bỏ bóng của checkbox
  //         },
  //       },
  //     },
  //   },
  //   MuiTab: {
  //     styleOverrides: {
  //       root: {
  //         borderRadius: 0, // Đổi kiểu dáng tab thành phẳng
  //         textTransform: 'none', // Loại bỏ việc chuyển đổi chữ hoa
  //         '&.Mui-selected': {
  //           color: '#1976d2', // Màu của tab được chọn
  //         },
  //       },
  //     },
  //   },
  //   MuiSelect: {
  //     styleOverrides: {
  //       root: {
  //         borderRadius: 0, // Đổi kiểu dáng select thành phẳng
  //         backgroundColor: '#fff', // Màu nền của select
  //         '& .MuiSelect-select': {
  //           borderRadius: 0, // Đổi kiểu dáng select thành phẳng
  //         },
  //         '& .MuiOutlinedInput-notchedOutline': {
  //           borderRadius: 0, // Đổi kiểu dáng viền select thành phẳng
  //         },
  //       },
  //     },
  //   },
  // },
});

export default theme;
