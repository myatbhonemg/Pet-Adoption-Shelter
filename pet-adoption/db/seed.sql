USE adoption_db; 

INSERT INTO users(username, password, email, phone, role)
Values
('shelter1', 'p455w0rd','shelter1@gmail.com','123456789','shelter'),
('shelter2', 'p455w0rd','shelter2@gmail.com', '987654321', 'shelter');

INSERT INTO users (username, password,email,phone,role) Values
('fred_123', 'p455w0rd','fred@gmail.com','555111222','adopter'),
('phoo_123','p455word','phoo@gmail.com', '444555222', 'adopter');

INSERT INTO pets (name,species_breed, photo_url,age, size, temperament,description, status, shelter_id) Values
('Bella', 'Dog - Labrador Retriever', 'images/bella.jpg', 3, 'Medium', 'Friendly, Energetic', 'Healthy and playful, loves being around people.', 'Active', 1),
('Max', 'Cat - Siamese', 'images/max.jpg', 2, 'Small', 'Calm, Gentle', 'Indoor cat, litter-trained, good with kids.', 'Active', 1),
('Luna', 'Dog - Beagle', 'images/luna.jpg', 4, 'Small', 'Curious, Playful', 'Loves walks and outdoor time.', 'Active', 1),
('Rocky', 'Dog - German Shepherd', 'images/rocky.jpg', 5, 'Large', 'Loyal, Protective', 'Trained and obedient, good with families.', 'Active', 1),
('Milo', 'Rabbit - Holland Lop', 'images/milo.jpg', 1, 'Small', 'Gentle, Quiet', 'Easy to care for, enjoys fresh vegetables.', 'Active', 1);

INSERT INTO pets (name,species_breed, photo_url,age, size, temperament,description, status, shelter_id) Values
('Coco', 'Dog - Poodle', 'images/coco.jpg', 3, 'Small', 'Friendly, Smart', 'Hypoallergenic and very affectionate.', 'Active', 2),
('Charlie', 'Cat - Persian', 'images/charlie.jpg', 2, 'Small', 'Calm, Lazy', 'Loves naps and brushing.', 'Active', 2),
('Buddy', 'Dog - Golden Retriever', 'images/buddy.jpg', 4, 'Large', 'Gentle, Loyal', 'Great with kids and other pets.', 'Active', 2),
('Daisy', 'Dog - Corgi', 'images/daisy.jpg', 2, 'Medium', 'Playful, Cheerful', 'Active and good with small children.', 'Active', 2),
('Nala', 'Cat - Bengal', 'images/nala.jpg', 3, 'Medium', 'Curious, Energetic', 'Beautiful coat, loves climbing and exploring.', 'Active', 2);