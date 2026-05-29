import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";
import { CardActionArea, Grid, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import "./ProductCard.css";

export default function ProductCard(props) {
  const navigate = useNavigate();

  const openProductDetail = () => {
    navigate(`/Products/${props.data.id}`);
  };

  const imageSrc = props.data.image 
    ? (props.data.image.startsWith("http") ? props.data.image : "/images/" + props.data.image) 
    : "/images/Cement-scaled.jpg";

  return (
    <Grid item xs={12} sm={6} md={4} key={props.i}>
      <Paper className="CardsList" elevation={0}>
        <Card sx={{ 
          height: "100%", 
          display: "flex", 
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 12px 24px rgba(0, 0, 0, 0.3)",
            borderColor: "rgba(245, 158, 11, 0.3)",
          }
        }}>
          <CardActionArea onClick={openProductDetail} sx={{ flexGrow: 1 }}>
            <Tooltip title="View Details" arrow TransitionComponent={Zoom}>
              <Box sx={{ position: "relative", pt: "80%", overflow: "hidden", bgcolor: "#111625" }}>
                <CardMedia
                  component="img"
                  image={imageSrc}
                  alt={props.data.name}
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    p: 2,
                    transition: "transform 0.5s ease",
                    "&:hover": {
                      transform: "scale(1.08)",
                    }
                  }}
                />
              </Box>
            </Tooltip>
            
            <CardContent sx={{ p: 2.5, flexGrow: 1 }}>
              <Typography 
                gutterBottom 
                variant="h6" 
                component="h3" 
                sx={{ 
                  fontSize: "1.1rem", 
                  fontWeight: 700,
                  mb: 1.5,
                  height: "2.8rem",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  color: "#f8fafc",
                }}
              >
                {props.data.name}
              </Typography>
              
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    bgcolor: "rgba(245, 158, 11, 0.1)", 
                    color: "#f59e0b",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "4px",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                  }}
                >
                  {props.data.categoryName || "Cement"}
                </Typography>
                
                <Typography variant="h6" component="span" sx={{ fontWeight: 800, color: "#f8fafc", fontSize: "1.2rem" }}>
                  ₹{props.data.price}
                </Typography>
              </Box>
            </CardContent>
          </CardActionArea>
        </Card>
      </Paper>
    </Grid>
  );
}
