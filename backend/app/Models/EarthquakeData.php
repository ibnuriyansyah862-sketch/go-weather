<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EarthquakeData extends Model
{
    use HasFactory;

    protected $fillable = [
        'magnitude',
        'depth',
        'latitude',
        'longitude',
        'location',
        'region',
        'description',
        'has_tsunami_potential',
        'source',
        'event_id',
        'occurred_at',
    ];

    protected $casts = [
        'magnitude' => 'decimal:1',
        'depth' => 'decimal:2',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'has_tsunami_potential' => 'boolean',
        'occurred_at' => 'datetime',
    ];
}
