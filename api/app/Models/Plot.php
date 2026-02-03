<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Plot extends Model
{
    use HasUuids;

    // Strong UUID setup
    protected $keyType = 'string';
    public $incrementing = false; 

    protected $fillable = [
        'project_id',
        'plot_number',
        'block_name',
        'use_type',
        'legal_area',
        'price_per_sqm',
        'geometry',
        'status',
    ];

    /**
     * Casts for precision. 
     * Geometry is handled as binary in DB, so we leave it out of casts.
     */
    protected function casts(): array
    {
        return [
            'legal_area'    => 'float',
            'price_per_sqm' => 'float',
        ];
    }

    /**
     * Relationship: Link back to the Project.
     */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    /**
     * Appends for JSON responses (Voucher ready).
     */
    protected $appends = ['total_price'];

    /**
     * Accessor for Total Price.
     * Calculation: Area * Rate per Sqm.
     */
    public function getTotalPriceAttribute(): float
    {
        return (float) ($this->legal_area * $this->price_per_sqm);
    }
}