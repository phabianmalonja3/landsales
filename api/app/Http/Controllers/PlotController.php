<?php

namespace App\Http\Controllers;

use App\Models\Plot;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlotController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
  public function store(Request $request)
{
    // 1. Validation
    $request->validate([
        'project_id'    => 'required|exists:projects,id',
        'plot_number'   => 'required|string',
        'use_type'      => 'required|string',
        'legal_area'    => 'required|numeric',
        'price_per_sqm' => 'required|numeric',
        'geometry'      => 'required', // Expecting the GeoJSON object/array
    ]);

    return DB::transaction(function () use ($request) {
        
        // If the geometry arrives as an array/object, we must encode it for MySQL
        $geometryData = is_array($request->geometry) 
                        ? json_encode($request->geometry) 
                        : $request->geometry;

        $plot = Plot::create([
            'id'            => (string) \Illuminate\Support\Str::uuid(),
            'project_id'    => $request->project_id,
            'plot_number'   => $request->plot_number,
            'block_name'    => $request->block_name,
            'use_type'      => $request->use_type,
            'legal_area'    => $request->legal_area,
            'price_per_sqm' => $request->price_per_sqm,
            'status'        => 'available',
            
            // FIX: Use the native MySQL function to convert JSON to Geometry
            // We use DB::raw to prevent Laravel from escaping the SQL function
            'geometry'      => DB::raw("ST_GeomFromGeoJSON('$geometryData')"),
        ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'Plot created and linked to project successfully',
            'plot'    => $plot
        ], 201);
    });
}

    /**
     * Display the specified resource.
     */
    public function show(Plot $plot)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Plot $plot)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Plot $plot)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Plot $plot)
    {
        //
    }
}
