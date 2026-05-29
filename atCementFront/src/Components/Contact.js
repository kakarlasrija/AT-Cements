import React, { useRef } from "react";
import email from "@emailjs/browser";
import "./Contact.css";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import HomeIcon from "@mui/icons-material/Home";
import MailIcon from "@mui/icons-material/Mail";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import { toast } from "react-toastify";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, .05)"
      : "rgba(0, 0, 0, .03)",
  flexDirection: "row-reverse",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

export default function Contact() {
  const [expanded, setExpanded] = React.useState("panel1");

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const tostMessage = () => {
    toast.success("Succesfully Email has Sent !", {
      position: "bottom-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  const form = useRef();
  function sendEmail(e) {
    e.preventDefault();

    email
      .sendForm(
        "service_ez0wkmi",
        "template_bc3ksxv",
        form.current,
        "Bl5okIRFJYUOsJFNV"
      )
      .then(
        (result) => {
          console.log(result.text);
        },
        (error) => {
          console.log(error.text);
        }
      );
    e.target.reset();
  }
  return (
    <>
      <section className="ContactBdy" id="Contact">
        <div className="contact-section">
          <div className="contact-info">
            <div className="contact-details">
              <div>Common queries answered</div>
              <div>
                <h2>Frequently asked Questions</h2>
              </div>
            </div>
            <div>
              <Accordion
                expanded={expanded === "panel1"}
                onChange={handleChange("panel1")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography>What types of cement do you supply?</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    We supply a wide range of cement products including Portland
                    cement, slag cement, and masonry cement.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel2"}
                onChange={handleChange("panel2")}
              >
                <AccordionSummary
                  aria-controls="panel2d-content"
                  id="panel2d-header"
                >
                  <Typography>
                    How do I know which type of cement is best for my project?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    The type of cement you need will depend on the specific
                    requirements of your project. Our team of experts can help
                    you determine which type of cement is most suitable for your
                    needs.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel3"}
                onChange={handleChange("panel3")}
              >
                <AccordionSummary
                  aria-controls="panel3d-content"
                  id="panel3d-header"
                >
                  <Typography>What is the minimum order quantity?</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    The minimum order quantity will depend on the specific
                    product you are ordering. Please contact us for more
                    information.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel4"}
                onChange={handleChange("panel4")}
              >
                <AccordionSummary
                  aria-controls="panel4d-content"
                  id="panel4d-header"
                >
                  <Typography>What are your delivery options?</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    We offer both standard and expedited delivery options, and
                    can deliver to most locations within our service area.
                    Delivery fees may apply.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel5"}
                onChange={handleChange("panel5")}
              >
                <AccordionSummary
                  aria-controls="panel5d-content"
                  id="panel5d-header"
                >
                  <Typography>Can I pick up my order?</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    Yes, you can pick up your order from our warehouse. Please
                    let us know when you place your order if you would like to
                    pick it up.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel6"}
                onChange={handleChange("panel6")}
              >
                <AccordionSummary
                  aria-controls="panel6d-content"
                  id="panel6d-header"
                >
                  <Typography>
                    How long does it take to receive my order?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    Delivery times will depend on your location and the type of
                    delivery you choose. We will provide you with an estimated
                    delivery time when you place your order.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel7"}
                onChange={handleChange("panel7")}
              >
                <AccordionSummary
                  aria-controls="panel7d-content"
                  id="panel7d-header"
                >
                  <Typography>What is your return policy?</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    We accept returns of unopened and unused products within a
                    specified timeframe. Please contact us for more information
                    on our return policy.
                  </Typography>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel8"}
                onChange={handleChange("panel8")}
              >
                <AccordionSummary
                  aria-controls="panel8d-content"
                  id="panel8d-header"
                >
                  <Typography>
                    Do you offer discounts for bulk orders?
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>
                    Yes, we offer discounts for bulk orders. Please contact us
                    for more information on pricing and discounts.
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </div>
          </div>
          <div className="contact-form">
            <div className="contact-detail">
              <h2>Contact Details</h2>
              <div>
                <HomeIcon fontSize="large" />
                <p>Greater Hyderabad, 500090, Telangana, India.</p>
              </div>
              <div>
                <MailIcon fontSize="large" />
                <p>atcementshelp@gmail.com</p>
              </div>
              <div>
                <ContactPhoneIcon fontSize="large" />
                <p> +91 9700 500 527</p>
              </div>
              <div>
                <AccessTimeFilledIcon fontSize="large" />
                <p> Mon - Fri 9:00 AM to 6:00 PM</p>
              </div>
            </div>
            <h2>Get in touch with us</h2>
            <form ref={form} className="contact" onSubmit={sendEmail}>
              <input
                type="text"
                name="name"
                className="text-box"
                placeholder="Your Name"
                required
              />
              <input
                type="submit"
                name="submit"
                className="send-btn"
                value="Send"
                onClick={tostMessage}
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Please send with your Email and Phone Number "
                required
              ></textarea>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
