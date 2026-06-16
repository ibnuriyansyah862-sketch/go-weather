<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'province',
        'city',
        'latitude',
        'longitude',
        'is_active',
    ];

    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'is_active' => 'boolean',
    ];

    public function weatherData()
    {
        return $this->hasMany(WeatherData::class)->latest('recorded_at');
    }

    public function latestWeather()
    {
        return $this->hasOne(WeatherData::class)->latest('recorded_at');
    }

    public function airQualityData()
    {
        return $this->hasMany(AirQualityData::class)->latest('recorded_at');
    }

    public function latestAirQuality()
    {
        return $this->hasOne(AirQualityData::class)->latest('recorded_at');
    }
}
