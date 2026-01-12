<?php

namespace Database\Factories;

use App\Models\MyJob;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Application>
 */
class ApplicationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'my_job_id' => $this->faker->numberBetween(1, 50),
            'applicant_name' => $this->faker->name(),
            'applicant_email' => $this->faker->email(),
            'resume_path' => $this->faker->url(),
            'status' => $this->faker->randomElement(['applied', 'shortlisted', 'interviewed', 'hired', 'rejected']),
        ];
    }
}
