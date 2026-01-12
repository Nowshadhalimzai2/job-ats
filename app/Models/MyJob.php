<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MyJob extends Model
{
    use \Illuminate\Database\Eloquent\Factories\HasFactory;
    protected $table = 'my_jobs';
    protected $fillable = [
        'title',
        'description',
        'location',
        'company_name',
        'salary',
    ];
    public function applications()
    {
        return $this->hasMany(Application::class, 'my_job_id');
    }
}