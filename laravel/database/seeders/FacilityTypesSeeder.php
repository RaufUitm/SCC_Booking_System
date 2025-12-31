<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FacilityTypesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $types = [
            'Dewan Seminar / Latihan',
            'Bilik Mesyuarat Mini',
            'Ruang Kelas Tuition',
            'Ruang Kelas Mengaji',
            'Studio Niaga Online',
            'Tapak Niaga Outdoor',
            'Tempahan Jahitan',
        ];

        foreach ($types as $type) {
            DB::table('facility_types')->updateOrInsert(
                ['slug' => \Str::slug($type)],
                ['name' => $type, 'description' => null, 'created_at' => now(), 'updated_at' => now()]
            );
        }
    }
}
