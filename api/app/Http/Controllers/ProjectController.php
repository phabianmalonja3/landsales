<?php
namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProjectController extends Controller
{
    /**
     * List all projects - used for the Next.js landing page.
     */
    public function index()
    {
        return response()->json(Project::all(), 200);
    }

    /**
     * Create Project - Using your Postman payload logic.
     */
    /**
 * Create Project - Strong implementation using built-in transactions.
 */
public function store(Request $request)
{
    // 1. Validate: Stop the SQL 1048 error before it happens.
    // If this fails, it returns a 422 error to Postman automatically.
    $request->validate([
        
        'projectName' => 'required|string|max:255',
        'region' => 'required|string',
        'district' => 'required|string',
        'council' => 'required|string',
        'firstInstallmentRate' => 'nullable|numeric',
    ]);

    // 2. Transaction: Strong wrapper that replaces manual try-catch.
    return DB::transaction(function () use ($request) {
        $project = Project::create([
            'id' => $request->projectId,
            'project_name' => $request->projectName,
            'project_description' => $request->projectDescription,
            'location_details' => [
                'region' => $request->region,
                'district' => $request->district,
                'council' => $request->council,
            ],
            // Use ?? to provide defaults if values are missing in Postman
            'first_installment_rate' => $request->firstInstallmentRate ?? 20.00,
            'application_grace_period' => $request->applicationGracePeriod ?? 1,
            'land_sales_grace_period_days' => $request->landSalesGracePeriod ?? 365,
            'terms_conditions' => $request->termsAndCondition,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Project added to database safely', 
            'project' => $project
        ], 201);
    });
}

    /**
     * Get a single project - used for the Plot Map view.
     */
    public function show($id)
    {
        $project = Project::find($id);
        if (!$project) return response()->json(['message' => 'Not found'], 404);
        
        return response()->json($project, 200);
    }

    /**
     * Update project - for adjusting grace periods or names.
     */
    public function update(Request $request, $id)
    {
        $project = Project::findOrFail($id);
        
        $project->update([
            'project_name' => $request->projectName ?? $project->project_name,
            'location_details' => [
                'region' => $request->region ?? $project->location_details['region'],
                'district' => $request->district ?? $project->location_details['district'],
                'council' => $request->council ?? $project->location_details['council'],
            ],
            'first_installment_rate' => $request->firstInstallmentRate ?? $project->first_installment_rate,
            'terms_conditions' => $request->termsAndCondition ?? $project->terms_conditions,
        ]);

        return response()->json(['message' => 'Project updated', 'project' => $project], 200);
    }

    /**
     * Delete project.
     */
    public function destroy($id)
    {
        Project::destroy($id);
        return response()->json(['message' => 'Project removed'], 200);
    }
}