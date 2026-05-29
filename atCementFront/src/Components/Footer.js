import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import Link from "@material-ui/core/Link";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const useStyles = makeStyles((theme) => ({
  footer: {
    backgroundColor: "#900C3F",
    padding: theme.spacing(6),
  },
}));

export default function Footer() {
  const classes = useStyles();

  return (
    <footer className={classes.footer}>
      <Grid container my={4} spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Typography style={{ color: "#FFC300" }} variant="h6">
            <b>
              <i>AT Cements Store</i>
            </b>
          </Typography>
          <Typography style={{ color: "#FFC0CB" }} variant="subtitle1">
            <p>Buy Cement Online at Best Price in Hyderabad.</p>
            <p>We Supply all known brand cement at wholesale price.</p>
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            style={{ color: "rgb(246,233,241" }}
            gutterBottom
          >
            <b>Help</b>
          </Typography>
          <Link href="#" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            My Account
          </Link>
          <br />

          <Link
            href="/contact"
            variant="subtitle1"
            style={{ color: "#FFC0CB" }}
          >
            Contact us
          </Link>

          <br />
          <Link href="#" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            Terms & Conditions
          </Link>

          <br />
          <Link href="#" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            FAQ
          </Link>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            style={{ color: "rgb(246,233,241" }}
            gutterBottom
          >
            <b>Links</b>
          </Typography>

          <Link href="/about" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            About us
          </Link>
          <br />
          <Link href="#" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            Cement Offers
          </Link>
          <br />
          <Link href="#" variant="subtitle1" style={{ color: "#FFC0CB" }}>
            Latest news
          </Link>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Link
            href="#"
            variant="subtitle1"
            style={{ color: "rgb(246,233,241" }}
          >
            <b>Subscribe for the Latest News</b>
          </Link>
          <br />
          <br />

          <TextField
            style={{ borderColor: "whitesmoke", color: "#FFFFFF" }}
            id="outlined-textarea"
            label="Email "
            placeholder="Placeholder"
            multiline
          />
          <br />
          <br />

          <Button
            style={{
              borderRadius: 35,
              backgroundColor: "#FFC300",
              padding: "18px 36px",
              fontSize: "10px",
              color: "#FFFFFF",
            }}
            variant="contained"
          >
            Subscribe
          </Button>
        </Grid>
      </Grid>
      <br />
      <hr />
      <div>
        <div style={{ color: "rgb(246,233,241" }}>
          © 2023 Copyright:{" "}
          <span>
            <b>
              <i>AtCementsStore.com</i>
            </b>
          </span>
        </div>
      </div>
    </footer>
  );
}
