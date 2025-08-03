const express = require("express")
const upload = require("../Middleware/Multer")
const MoviesController = require("./MovisController")

let MoviseRouter = express.Router()


MoviseRouter.post("/uplode", upload.fields([ 
  { name: 'video', maxCount: 2 },
  { name: 'image', maxCount: 1 },
 
]), MoviesController.createMovie)
MoviseRouter.get('/allmovies', MoviesController.getAllMovies);
// MoviseRouter.get('/movies/:id', MoviesController.getMovieById);
MoviseRouter.put('/movies/:id', upload.fields([
  { name: 'video', maxCount: 4 },
  { name: 'image', maxCount: 1 },
]), MoviesController.updateMovie);
MoviseRouter.delete('/delete/:id', MoviesController.deleteMovie);
MoviseRouter.get("/view", MoviesController.ViewController)
MoviseRouter.get("/totelview", MoviesController.TotalViewers)
MoviseRouter.get("/genre-view-stats", MoviesController.getGenreViewStats)
MoviseRouter.get('/movies/by-tag', MoviesController.getMoviesByTag);
MoviseRouter.get('/movies/:id', MoviesController.getMovieById);

MoviseRouter.post("/add-rating", MoviesController.addRating);

// Get average rating of a movie by ID
MoviseRouter.get("/average-rating/:id", MoviesController.getAverageRating);

// Get all movies stats: name, duration, views, rating
MoviseRouter.get("/movie-stats", MoviesController.getAllMovieStats);
MoviseRouter.get("/category", MoviesController.getCategoryByMovies);
module.exports = MoviseRouter