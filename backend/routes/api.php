<?php

use App\Http\Controllers\Api\AirQualityController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\EarthquakeController;
use App\Http\Controllers\Api\LocationController;
use App\Http\Controllers\Api\TsunamiController;
use App\Http\Controllers\Api\WeatherController;
use Illuminate\Support\Facades\Route;

// Dashboard
Route::get('/dashboard/summary', [DashboardController::class, 'summary']);
Route::get('/dashboard/map-data', [DashboardController::class, 'mapData']);

// Locations
Route::get('/locations/provinces', [LocationController::class, 'provinces']);
Route::apiResource('/locations', LocationController::class);

// Weather
Route::get('/weather/current', [WeatherController::class, 'current']);
Route::get('/weather/{locationId}/refresh', [WeatherController::class, 'show']);
Route::get('/weather/{locationId}/history', [WeatherController::class, 'history']);
Route::get('/weather', [WeatherController::class, 'index']);

// Air Quality
Route::get('/air-quality/current', [AirQualityController::class, 'current']);
Route::get('/air-quality/{locationId}/refresh', [AirQualityController::class, 'show']);
Route::get('/air-quality', [AirQualityController::class, 'index']);

// Earthquakes
Route::get('/earthquakes/latest', [EarthquakeController::class, 'latest']);
Route::get('/earthquakes/recent', [EarthquakeController::class, 'recent']);
Route::get('/earthquakes/{id}', [EarthquakeController::class, 'show']);
Route::get('/earthquakes', [EarthquakeController::class, 'index']);

// Tsunami
Route::get('/tsunami/active', [TsunamiController::class, 'active']);
Route::get('/tsunami/latest', [TsunamiController::class, 'latest']);
Route::get('/tsunami/history', [TsunamiController::class, 'history']);
Route::get('/tsunami/{id}', [TsunamiController::class, 'show']);
Route::get('/tsunami', [TsunamiController::class, 'index']);
