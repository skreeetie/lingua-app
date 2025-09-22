import { Box, MenuItem, Select, Typography } from "@mui/material";

const Settings = () => {
  return (
    <Box sx={{ p: "32px 40px" }}>
      <Typography
        sx={{
          fontWeight: "600",
          fontSize: "34px",
          lineHeight: "175%",
          color: "#000",
        }}
      >
        Настройки
      </Typography>
      <Box sx={{ m: "36px 24px 18px 24px" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography
            sx={{
              fontWeight: "500",
              fontSize: "30px",
              color: "#000",
              ml: "8px",
            }}
          >
            Язык интерфейса
          </Typography>
          <Select
            sx={{
              display: "block",
              maxWidth: "800px",
              borderRadius: "20px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "0.5px solid #878787",
              },
            }}
            id="language-select"
            defaultValue={"ru"}
          >
            <MenuItem value={"ru"}>Русский</MenuItem>
            <MenuItem value={"en"}>Английский</MenuItem>
          </Select>
        </Box>
      </Box>
    </Box>
  );
};

export default Settings;
