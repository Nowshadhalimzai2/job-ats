<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    use \Illuminate\Database\Eloquent\Factories\HasFactory;
    protected $table = 'applications';
    protected $fillable = [
        'job_id',
        'applicant_name',
        'applicant_email',
        'resume_path',
        'cover_letter',
        'status',
    ];
    public function myJob(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(MyJob::class, 'my_job_id');
    }
}