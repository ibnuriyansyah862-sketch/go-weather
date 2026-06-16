<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WeatherData extends Model
{
    use HasFactory;

    protected $fillable = [
        'location_id',
        'temperature',
        'feels_like',
        'humidity',
        'wind_speed',
        'wind_direction',
        'condition',
        'icon',
        'visibility',
        'pressure',
        'recorded_at',
    ];

    protected $casts = [
        'temperature' => 'decimal:2',
        'feels_like' => 'decimal:2',
        'wind_speed' => 'decimal:2',
        'recorded_at' => 'datetime',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
