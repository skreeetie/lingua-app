import { Box, MenuItem, Select, Switch, Typography } from "@mui/material";

const switchStyles = {
  "&.MuiSwitch-root": {
    width: "80px",
    height: "55px",
  },
  "& .MuiSwitch-switchBase": {
    color: "#fff",
    left: "7px",
    top: "7px",
    "& .MuiSwitch-thumb": {
      boxShadow: "none",
      width: "23px",
      height: "23px",
    },
    "&.Mui-checked": {
      transform: "translateX(25px)",
      color: "#fff",
    },
    "&.Mui-checked + .MuiSwitch-track": {
      opacity: "1",
      borderRadius: "20px",
    },
  },
  "& .MuiSwitch-track": {
    borderRadius: "20px",
    opacity: "0.38",
  },
};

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
      <Box
        sx={{
          m: "36px 24px 18px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "42px",
          maxWidth: "806px",
        }}
      >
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
              fontSize: "20px",
              fontWeight: "500",
              color: "#000",
            }}
            id="language-select"
            defaultValue={"ru"}
          >
            <MenuItem value={"ru"}>Русский</MenuItem>
            <MenuItem value={"en"}>Английский</MenuItem>
          </Select>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <Typography
              sx={{
                fontWeight: "500",
                fontSize: "30px",
                color: "#000",
                ml: "8px",
              }}
            >
              Временная зона
            </Typography>
            <Switch sx={switchStyles} disableRipple defaultChecked />
          </Box>
          <Select
            sx={{
              display: "block",
              maxWidth: "800px",
              borderRadius: "20px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "0.5px solid #878787",
              },
              fontSize: "20px",
              fontWeight: "500",
              color: "#000",
            }}
            id="timezone-select"
            defaultValue={"gmt+3"}
          >
            <MenuItem value={"gmt+3"}>(GMT+3:00) Москва</MenuItem>
            <MenuItem value={"gmt+4"}>(GMT+4:00) Самара</MenuItem>
          </Select>
        </Box>
      </Box>
    </Box>
  );
};

export default Settings;
