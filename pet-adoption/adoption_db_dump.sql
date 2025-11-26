-- MySQL dump 10.13  Distrib 5.7.28, for Linux (x86_64)
--
-- Host: localhost    Database: adoption_db
-- ------------------------------------------------------
-- Server version	5.7.28-0ubuntu0.18.04.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `applications`
--

DROP TABLE IF EXISTS `applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `applications` (
  `application_id` int(11) NOT NULL AUTO_INCREMENT,
  `pet_id` int(11) NOT NULL,
  `adopter_id` int(11) NOT NULL,
  `home_setup` text,
  `prior_pets` text,
  `status` enum('Submitted','Under review','Approved','Declined') DEFAULT 'Submitted',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`application_id`),
  KEY `pet_id` (`pet_id`),
  KEY `adopter_id` (`adopter_id`),
  CONSTRAINT `applications_ibfk_1` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`pet_id`),
  CONSTRAINT `applications_ibfk_2` FOREIGN KEY (`adopter_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `applications`
--

LOCK TABLES `applications` WRITE;
/*!40000 ALTER TABLE `applications` DISABLE KEYS */;
/*!40000 ALTER TABLE `applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pets`
--

DROP TABLE IF EXISTS `pets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pets` (
  `pet_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `species_breed` varchar(100) NOT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `age` int(11) DEFAULT NULL,
  `size` enum('Small','Medium','Large') DEFAULT NULL,
  `temperament` varchar(255) DEFAULT NULL,
  `description` text,
  `status` enum('Active','Adopted') DEFAULT 'Active',
  `created_at` date DEFAULT NULL,
  `shelter_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`pet_id`),
  KEY `shelter_id` (`shelter_id`),
  CONSTRAINT `pets_ibfk_1` FOREIGN KEY (`shelter_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pets`
--

LOCK TABLES `pets` WRITE;
/*!40000 ALTER TABLE `pets` DISABLE KEYS */;
INSERT INTO `pets` VALUES (1,'Bella','Dog - Labrador Retriever','images/bella.jpg',3,'Medium','Friendly, Energetic','Healthy and playful, loves being around people.','Active',NULL,1),(2,'Max','Cat - Siamese','images/max.jpg',2,'Small','Calm, Gentle','Indoor cat, litter-trained, good with kids.','Active',NULL,1),(3,'Luna','Dog - Beagle','images/luna.jpg',4,'Small','Curious, Playful','Loves walks and outdoor time.','Active',NULL,1),(4,'Rocky','Dog - German Shepherd','images/rocky.jpg',5,'Large','Loyal, Protective','Trained and obedient, good with families.','Active',NULL,1),(5,'Milo','Rabbit - Holland Lop','images/milo.jpg',1,'Small','Gentle, Quiet','Easy to care for, enjoys fresh vegetables.','Active',NULL,1),(6,'Coco','Dog - Poodle','images/coco.jpg',3,'Small','Friendly, Smart','Hypoallergenic and very affectionate.','Active',NULL,2),(7,'Charlie','Cat - Persian','images/charlie.jpg',2,'Small','Calm, Lazy','Loves naps and brushing.','Active',NULL,2),(8,'Buddy','Dog - Golden Retriever','images/buddy.jpg',4,'Large','Gentle, Loyal','Great with kids and other pets.','Active',NULL,2),(9,'Daisy','Dog - Corgi','images/daisy.jpg',2,'Medium','Playful, Cheerful','Active and good with small children.','Active',NULL,2),(10,'Nala','Cat - Bengal','images/nala.jpg',3,'Medium','Curious, Energetic','Beautiful coat, loves climbing and exploring.','Active',NULL,2),(11,'Rambo','Rottweiler','https://cdn.wamiz.fr/cdn-cgi/image/format=auto,quality=80,width=532,height=532,fit=cover/animal/breed/dog/adult/66e7f82d4721d548642540.jpg',2,'Large','Loyal, Strong, Active','Active','Active',NULL,2),(12,'Panda','Chin','images/dog.jpg',3,'Medium','Friendly, Energetic','test ','Active',NULL,1);
/*!40000 ALTER TABLE `pets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` enum('shelter','adopter') NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'shelter1','p455w0rd','shelter1@gmail.com','123456789','shelter','2025-11-24 11:32:10'),(2,'shelter2','p455w0rd','shelter2@gmail.com','987654321','shelter','2025-11-24 11:32:10'),(3,'fred_123','p455w0rd','fred@gmail.com','555111222','adopter','2025-11-24 11:32:10'),(4,'phoo_123','p455word','phoo@gmail.com','444555222','adopter','2025-11-24 11:32:10');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-26 18:59:18
