const database = include('/databaseConnection');
const bcrypt = require('bcrypt');
const saltRounds = 12;

//=============================================================================
//                            RESTAURANTS
//=============================================================================

async function getAllRestaurants() {
	let sqlQuery = `
		SELECT * FROM restaurant_review.restaurant;
	`;
	
	try {
		const results = await database.query(sqlQuery);
		console.log(results[0]);
		return results[0];
	}
	catch (err) {
		console.log("Error selecting from restaurant table");
		console.log(err);
		return null;
	}
}


async function addRestaurant(postData) {
	// let hashedPassword = await bcrypt.hash(postData.password, saltRounds);
	let sqlInsertRestaurant= `
	INSERT INTO restaurant (name, description)
	VALUES (:name, :description);
	`;
	let params = {
		name: postData.name,
		description: postData.description,
	};
	console.log(sqlInsertRestaurant);
	try {
		const results = await database.query(sqlInsertRestaurant, params);
		let insertedID = results[0].insertId;
		console.log("🙋Inserted new restaurant with ID:");
		console.log(insertedID);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}
async function deleteRestaurant(restaurantId) {
	let sqlDeleteRestaurant = `
	DELETE FROM restaurant_review
	WHERE restaurant_review = :restaurantID
	`;
	let params = {
		restaurantID: restaurantId
	};
	console.log(sqlDeleteRestaurant);
	try {
		await database.query(sqlDeleteRestaurant, params);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}

//=============================================================================
//                            REVIEWS
//=============================================================================
async function getAllRestaurants() {
	let sqlQuery = `
		SELECT * FROM restaurant_review.restaurant;
	`;
	
	try {
		const results = await database.query(sqlQuery);
		console.log(results[0]);
		return results[0];
	}
	catch (err) {
		console.log("Error selecting from restaurant table");
		console.log(err);
		return null;
	}
}


async function addRestaurant(postData) {
	// let hashedPassword = await bcrypt.hash(postData.password, saltRounds);
	let sqlInsertRestaurant= `
	INSERT INTO restaurant_review.restaurant (name, description)
	VALUES (:name, :description);
	`;
	let params = {
		name: postData.name,
		description: postData.description,
	};
	console.log(sqlInsertRestaurant);
	try {
		const results = await database.query(sqlInsertRestaurant, params);
		let insertedID = results[0].insertId;
		console.log("🙋Inserted new restaurant with ID:");
		console.log(insertedID);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}
async function deleteRestaurant(restaurantId) {
	let sqlDeleteRestaurant = `
	DELETE FROM restaurant_review.restaurant
	WHERE restaurant_id = :restaurantID   
	`;
	let params = {
		restaurantID: restaurantId
	};
	console.log(sqlDeleteRestaurant);
	try {
		await database.query(sqlDeleteRestaurant, params);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}

//=============================================================================
//							REVIEWS
//=============================================================================
async function getAllReviews() {
	let sqlQuery = `
		SELECT * FROM restaurant_review.review;
	`;
	
	try {
		const results = await database.query(sqlQuery);
		console.log(results[0]);
		return results[0];
	}
	catch (err) {
		console.log("Error selecting from review table");
		console.log(err);
		return null;
	}
}


async function addReview(postData) {
	// let hashedPassword = await bcrypt.hash(postData.password, saltRounds);
	let sqlInsertReview= `
	INSERT INTO restaurant_review.review (reviewer_name, details, rating, restaurant_id)
	VALUES (:reviewer_name, :details, :rating, :restaurant_id);
	`;
	let params = {
		reviewer_name: postData.reviewer_name,
		details: postData.details,
		rating: postData.rating,
		restaurant_id: postData.restaurant_id,
	};
	console.log(sqlInsertReview);
	try {
		const results = await database.query(sqlInsertReview, params);
		let insertedID = results[0].insertId;
		console.log("🙋Inserted new review with ID:");
		console.log(insertedID);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}
async function deleteReview(reviewId) {
	let sqlDeleteReview = `
	DELETE FROM restaurant_review
	WHERE review_id = :reviewID
	`;
	let params = {
		reviewID: reviewId
	};
	console.log(sqlDeleteReview);
	try {
		await database.query(sqlDeleteReview, params);
		return true;
	}
	catch (err) {
		console.log(err);
		return false;
	}
}


module.exports = {getAllRestaurants, addRestaurant, deleteRestaurant,
	getAllReviews, addReview, deleteReview
}
