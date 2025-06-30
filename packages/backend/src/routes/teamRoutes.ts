
import express from 'express';
const router = express.Router();

const teamMembers = [{
  name: "Bat-chen Schlesinger",
  title: "Founder and CEO",
  linkedinUrl: "https://www.linkedin.com/in/bat-chen-schlesinger/",
  image: "/lovable-uploads/9fceb6b7-bfb7-4ede-9b5e-bfea37cec8e9.png"
}, {
  name: "Omer Brandes",
  title: "Co-Founder",
  linkedinUrl: "https://www.linkedin.com/in/omer-brandes-adv/",
  image: "/lovable-uploads/bb7ac571-00c1-4e6b-a001-37012446da1d.png"
}, {
  name: "Sue Crismon",
  title: "Partner",
  linkedinUrl: "https://www.linkedin.com/in/sue-crismon-402b1a18/",
  image: "/lovable-uploads/c664bc08-7ac1-4462-929e-0d1019c40ab4.png"
}, {
  name: "Itai Radberg",
  title: "Marketing and Business Development Executive",
  linkedinUrl: "https://www.linkedin.com/in/itai-radberg-02a94a195/",
  image: "/lovable-uploads/eccbfba5-5146-4b82-ba01-ee97a89c7c5a.png"
}];

router.get('/', (req, res) => {
  res.json({
    success: true,
    data: teamMembers
  });
});

export default router;
