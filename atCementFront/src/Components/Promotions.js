import { Box, styled } from "@mui/system";
import { Slide, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export const PromotionsContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("md")]: {
    padding: "20px 0px 20px 0px",
  },
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "10px 0px 10px 0px",
  overflow: "hidden",
}));

export const MessageText = styled(Typography)(({ theme }) => ({
  fontFamily: '"Montez", "cursive"',
  [theme.breakpoints.up("md")]: {
    fontSize: "10rem",
  },
  color: "#C71585",
  fontSize: "10rem",
}));

const messages = [
  "10% off on your first order!",
  "Summer sale starts now, hurry up :) ",
  "Buy Cement Online at Wholesae Price  :)",
];
export default function Promotions() {
  const containerRef = useRef();
  const [show, setShow] = useState(true);
  const [messageIndex, setMessageIndex] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setShow(false);
    }, 3000);
    const intervalId = setInterval(() => {
      // get next message
      setMessageIndex((i) => (i + 1) % messages.length);

      // slide the message in
      setShow(true);

      setTimeout(() => {
        setShow(false);
      }, 3000);
    }, 4000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <PromotionsContainer ref={containerRef} overflow="hidden">
      <Slide
        direction={show ? "left" : "right"}
        in={show}
        container={containerRef.current}
        timeout={{
          enter: 600,
          exit: 70,
        }}
      >
        <Box display="flex" justifyContent="center" alignItems="center">
          <MessageText><b><i>{messages[messageIndex]}</i></b></MessageText>
        </Box>
      </Slide>
    </PromotionsContainer>
  );
}
