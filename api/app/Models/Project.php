<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{

use HasUuids;


protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'project_name',
        'location_details',
        'first_installment_rate',
        'terms_conditions',
        'application_grace_period',
        // 'land_sales_grace_period_days'
    ];

        /**
        * Get the attributes that should be cast.
        *
        * @return array<string, string>
        */



    protected function casts(): array
    {
        return [
        'location_details' => 'array',
    'first_installment_rate' => 'float',
    'application_grace_period' => 'integer',
    // 'land_sales_grace_period_days' => 'integer'
    ];
    }
}
