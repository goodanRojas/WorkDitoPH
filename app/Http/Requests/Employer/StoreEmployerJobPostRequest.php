<?php

namespace App\Http\Requests\Employer;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEmployerJobPostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isEmployer() ?? false;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'job_category_id' => ['required', 'integer', 'exists:job_categories,id'],
            'employment_type' => ['required', Rule::in(['full_time', 'part_time', 'contract', 'internship', 'temporary'])],
            'work_setup' => ['required', Rule::in(['onsite', 'remote', 'hybrid'])],
            'salary_min' => ['nullable', 'numeric', 'min:0'],
            'salary_max' => ['nullable', 'numeric', 'min:0', 'gte:salary_min'],
            'salary_type' => ['nullable', Rule::in(['monthly', 'daily', 'hourly', 'project_based'])],
            'location' => ['required', 'string', 'max:255'],
            'barangay' => ['nullable', 'string', 'max:255'],
            'municipality' => ['required', 'string', 'max:255'],
            'province' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'qualifications' => ['nullable', 'string'],
            'responsibilities' => ['nullable', 'string'],
            'required_skills' => ['nullable', 'array'],
            'required_skills.*' => ['string', 'max:100'],
            'number_of_vacancies' => ['required', 'integer', 'min:1'],
            'application_deadline' => ['nullable', 'date', 'after_or_equal:today'],
            'status' => ['required', Rule::in(['draft', 'pending_approval'])],
        ];
    }
}
