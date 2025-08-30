import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="py-20 bg-black">
      <h2 className="text-3xl font-bold text-center mb-10">Experience & Leadership</h2>
      <div className="space-y-6 max-w-3xl mx-auto px-6">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <h3 className="text-xl font-semibold">Leadership experience 1</h3>
          <p className="text-gray-400">
            Lead a team of 3 in building a sign language detection app
             using Ultralytics models.This projects use YOLO as the model that has been trained with ASL and BISINDO sign language.
             In this course we got an A grade.
          </p>
        </motion.div>
              <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <h3 className="text-xl font-semibold">Leadership experience 2</h3>
          <p className="text-gray-400">
            Lead a team of 3 in making a reserach paper about Comparing YOLO and R CNN models for sign language detection.
            in this project we conducted a research to compare the performance of YOLO and R CNN models in detecting BISINDO sign language gestures.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <h3 className="text-xl font-semibold">Leadership Experince 3</h3>
          <p className="text-gray-400">
           Lead a team of 6 people in Data analytics course and Database Technology course. In data analytics i 
           build a Furniture sales prediction app using Streamlit with linear regression and XGBosst model, I also create a dasboard using
           PowerBI to visualize the data and make it easier to understand. In Database technology i singlehandedly build a database , frontennd ,and backend for movie ticketing app. I use laravel as the backend framework and MySQL as the database.
           this project got an A grade from my professor.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <h3 className="text-xl font-semibold">Teacher for Indonesia</h3>
          <p className="text-gray-400">
            Become a group leader in Teacher For Indonesia Character Building Agama project titled Bridged interfaith dialogue between Istiqlal Mosque and Jakarta Cathedral through tech initiatives.
          </p>
        </motion.div>
        
           <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <h3 className="text-xl font-semibold">Google Developer and Google Developer Club on Campus</h3>
          <p className="text-gray-400">
           Becoming a member of Google Developer and Google Developer Club on Campus, where I participate in various tech events and workshops to enhance my skills and network with other developers. I also Attend Google event such as Google Juara GCP where i complete 16 medals and achieved diamond tier in Google cloud skill boost
          </p>
        </motion.div>
      </div>
    </section>
  );
}
