<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TsunamiAlert extends Model
{
    use HasFactory;

    protected $fillable = [
        'status',
        'affected_area',
        'latitude',
        'longitude',
        'magnitude',
        'description',
        'source',
        'event_id',
        'alert_time',
        'expires_at',
        'is_active',
    ];

    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'magnitude' => 'decimal:1',
        'alert_time' => 'datetime',
        'expires_at' => 'datetime',
        'is_active' => 'boolean',
    ];
}
