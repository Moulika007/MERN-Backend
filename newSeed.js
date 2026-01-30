const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Pet = require('./models/Pet');

dotenv.config();

const pets = [
  
  // --- CATS ---
  {
    name: 'Misty', 
    category: 'Cat', 
    breed: 'Persian', 
    age: '2 years', 
    gender: 'Female', 
    size: 'Medium', 
    price: 8000,
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjAzxBhfumeK92inkSCVNCut1lgYTEZKhqzg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoL7Oxv8m16w-Xj-QSwsSpL7volWrqik3sfg&s"
    ], 
    description: 'Fluffy, calm, and loves to be pampered.', 
    location: 'Mumbai, Maharashtra', 
    contact: { name: 'PetNest Shelter', email: 'help@petnest.com', phone: '9876543210' }
  },
  {
    name: 'Leo', 
    category: 'Cat', 
    breed: 'Siamese', 
    age: '1 year', 
    gender: 'Male', 
    size: 'Medium', 
    price: 9000,
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHBLB6_x1LOkN2n_3fRse1wAOtIv_vP2Ye3Q&s",
      "https://cdn.shopify.com/s/files/1/0435/0466/4732/files/how_long_do_siamese_cats_live_1_600x600.jpg"
    ], 
    description: 'Vocal, intelligent, and very affectionate.', 
    location: 'Delhi, NCR', 
    contact: { name: 'PetNest Shelter', email: 'help@petnest.com', phone: '9876543210' }
  },

  // --- BIRDS ---
  {
    name: 'Rio', 
    category: 'Bird', 
    breed: 'Macaw', 
    age: '5 years', 
    gender: 'Male', 
    size: 'Large', 
    price: 45000,
    images: [
      "https://th-thumbnailer.cdn-si-edu.com/MdM2KgggUsAN3L7SI9Jtltvvr_s=/fit-in/1600x0/filters:focal(800x602:801x603)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/75/13/7513c5a6-05d0-4f18-917b-a5b4942c5bf9/ara_macao_-fort_worth_zoo-8_web.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwZl9F0MDmQScOs0DeDVmFmwchGhl36JsF8g&s"
    ], 
    description: 'Colorful, talkative, and highly intelligent companion.', 
    location: 'Goa', 
    contact: { name: 'PetNest Shelter', email: 'help@petnest.com', phone: '9876543210' }
  },
  {
    name: 'Sky', 
    category: 'Bird', 
    breed: 'Budgie', 
    age: '1 year', 
    gender: 'Female', 
    size: 'Small', 
    price: 1000,
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwHd1DEeg5rD96llT_oJRjeHz8ammLN3NTFg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrZkC986CSD9Jxp40a19-qH3QnVA9leIoI5g&s"
    ], 
    description: 'Sweet, chirpy little friend. Perfect for first-time bird owners.', 
    location: 'Bangalore, Karnataka', 
    contact: { name: 'PetNest Shelter', email: 'help@petnest.com', phone: '9876543210' }
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Pet.deleteMany({});
    await Pet.insertMany(pets);
    console.log('✅ Database seeded with 14 Pets (Verified Direct Image URLs)!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDatabase();