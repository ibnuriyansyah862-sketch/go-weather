<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AirQualityData extends Model
{
    use HasFactory;

    protected $fillable = [
        'location_id',
        'aqi',
        'category',
        'pm25',
        'pm10',
        'co',
        'no2',
        'so2',
        'o3',
        'recorded_at',
    ];

    protected $casts = [
        'pm25' => 'decimal:2',
        'pm10' => 'decimal:2',
        'recorded_at' => 'datetime',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public static function getCategory(int $aqi): string
    {
        if ($aqi <= 50) return 'Good';
        if ($aqi <= 100) return 'Moderate';
        if ($aqi <= 150) return 'Unhealthy for Sensitive Groups';
        if ($aqi <= 200) return 'Unhealthy';
        if ($aqi <= 300) return 'Very Unhealthy';
        return 'Hazardous';
    }
}
