<?php

namespace App\Services;

use Carbon\Carbon;

class PastVideoService
{
    private const LAGNAMS = ['Mesha', 'Vrishabha', 'Mithuna', 'Kataka', 'Simha', 'Kanya', 'Thula', 'Virishika', 'Dhanus', 'Makara', 'Kumbha', 'Meena'];

    private const RASI_NAKSHATRA_ROWS = [
        ['Mesha', 'Aswini'],
        ['Mesha', 'Bharani'],
        ['Mesha', 'Krittika'],
        ['Vrishabha', 'Krittika'],
        ['Vrishabha', 'Rohini'],
        ['Vrishabha', 'Mrigasira'],
        ['Mithuna', 'Mrigasira'],
        ['Mithuna', 'Ardra'],
        ['Mithuna', 'Punarvasu'],
        ['Kataka', 'Punarvasu'],
        ['Kataka', 'Pushya'],
        ['Kataka', 'Ashlesha'],
        ['Simha', 'Makha'],
        ['Simha', 'Poorvaphalguni'],
        ['Simha', 'Uttaraphalguni'],
        ['Kanya', 'Uttaraphalguni'],
        ['Kanya', 'Hastha'],
        ['Kanya', 'Chitra'],
        ['Thula', 'Chitra'],
        ['Thula', 'Swathi'],
        ['Thula', 'Vishakha'],
        ['Virishika', 'Vishakha'],
        ['Virishika', 'Anuradha'],
        ['Virishika', 'Jyestha'],
        ['Dhanus', 'Moola'],
        ['Dhanus', 'Poorvashada'],
        ['Dhanus', 'Uttarashada'],
        ['Makara', 'Uttarashada'],
        ['Makara', 'Sravana'],
        ['Makara', 'Dhanistha'],
        ['Kumbha', 'Dhanistha'],
        ['Kumbha', 'Satabhisha'],
        ['Kumbha', 'Poorvabhadrapada'],
        ['Meena', 'Poorvabhadrapada'],
        ['Meena', 'Uttarabhadrapada'],
        ['Meena', 'Revathi'],
    ];

    private const NAME_MAP = [
        'MESHAM' => 'Mesha',
        'RISHABAM' => 'Vrishabha',
        'MITHUNAM' => 'Mithuna',
        'KADAGAM' => 'Kataka',
        'SIMMAM' => 'Simha',
        'KANNI' => 'Kanya',
        'THULAM' => 'Thula',
        'VIRUCHIGAM' => 'Virishika',
        'DHANUSU' => 'Dhanus',
        'MAGARAM' => 'Makara',
        'KUMBAM' => 'Kumbha',
        'MEENAM' => 'Meena',
        'Ashwini' => 'Aswini',
        'Bharani' => 'Bharani',
        'Krittika' => 'Krittika',
        'Rohini' => 'Rohini',
        'Mrigashirsha' => 'Mrigasira',
        'Ardra' => 'Ardra',
        'Punarvasu' => 'Punarvasu',
        'Pushya' => 'Pushya',
        'Ashlesha' => 'Ashlesha',
        'Magha' => 'Makha',
        'Purva Phalguni' => 'Poorvaphalguni',
        'Uttara Phalguni' => 'Uttaraphalguni',
        'Hasta' => 'Hastha',
        'Chitra' => 'Chitra',
        'Swati' => 'Swathi',
        'Vishakha' => 'Vishakha',
        'Anuradha' => 'Anuradha',
        'Jyeshtha' => 'Jyestha',
        'Mula' => 'Moola',
        'Purva Shadha' => 'Poorvashada',
        'Uttara Shadha' => 'Uttarashada',
        'Shravana' => 'Sravana',
        'Dhanishta' => 'Dhanistha',
        'Shatabhisha' => 'Satabhisha',
        'Purva Bhadrapada' => 'Poorvabhadrapada',
        'Uttara Bhadrapada' => 'Uttarabhadrapada',
        'Revati' => 'Revathi',
    ];

    private const AGE_FILES = [
        ['minAge' => 16, 'maxAge' => 16, 'fileName' => '16.xlsx'],
        ['minAge' => 17, 'maxAge' => 17, 'fileName' => '17.xlsx'],
        ['minAge' => 18, 'maxAge' => 18, 'fileName' => '18.xlsx'],
        ['minAge' => 19, 'maxAge' => 19, 'fileName' => '19.xlsx'],
        ['minAge' => 20, 'maxAge' => 20, 'fileName' => '20.xlsx'],
        ['minAge' => 21, 'maxAge' => 21, 'fileName' => '21.xlsx'],
        ['minAge' => 22, 'maxAge' => 26, 'fileName' => '22 TO 26.xlsx'],
        ['minAge' => 27, 'maxAge' => 32, 'fileName' => '27 TO 32.xlsx'],
        ['minAge' => 33, 'maxAge' => 37, 'fileName' => '33 TO 37.xlsx'],
        ['minAge' => 38, 'maxAge' => 42, 'fileName' => '38 TO 42.xlsx'],
        ['minAge' => 43, 'maxAge' => 50, 'fileName' => '43 TO 50.xlsx'],
        ['minAge' => 51, 'maxAge' => 60, 'fileName' => '51 TO 60.xlsx'],
    ];

    private const DASHA_SHEET_MAP = [
        'SUN' => 'SUN',
        'MOON' => 'MOON',
        'MARS' => 'MARS',
        'MERCURY' => 'BUDHAN',
        'JUPITER' => 'GURU',
        'VENUS' => 'VENUS',
        'SATURN' => 'SANI',
        'RAHU' => 'RAHU',
        'KETU' => 'KETU',
    ];

    private const PAST_LAGNAMS = ['MESHAM', 'RISHABAM', 'MITHUNAM', 'KADAKAM', 'SIMMAM', 'KANNI', 'THULAM', 'VRICHIGAM', 'DHANUS', 'MAKARAM', 'KUMBHAM', 'MEENAM'];

    private const PAST_LAGNAM_MAP = [
        'MESHAM' => 'MESHAM',
        'RISHABAM' => 'RISHABAM',
        'MITHUNAM' => 'MITHUNAM',
        'KADAGAM' => 'KADAKAM',
        'SIMMAM' => 'SIMMAM',
        'KANNI' => 'KANNI',
        'THULAM' => 'THULAM',
        'VIRUCHIGAM' => 'VRICHIGAM',
        'DHANUSU' => 'DHANUS',
        'MAGARAM' => 'MAKARAM',
        'KUMBAM' => 'KUMBHAM',
        'MEENAM' => 'MEENAM',
    ];

    public function build(array $input): array
    {
        $dob = $this->parseDateTime($input['dob']);
        $currentAge = $this->currentAge($dob);
        $currentLaknam = $input['currentLaknam'];
        $rasi = $input['rasi'];
        $nakshatra = $input['nakshatra'];
        $dashaPeriods = $input['dashaPeriods'];

        $rows = [];

        for ($index = 0; $index < 10; $index++) {
            $age = $currentAge - $index - 1;
            $ageDate = $dob->copy()->addYears($age);
            $period = $this->findDashaPeriod($ageDate, $dashaPeriods);
            $videoLookup = $period ? $this->pastVideoLookup($age, (int) $ageDate->format('Y'), $currentLaknam, $period) : null;

            $rows[] = [
                'age' => $age,
                'year' => (int) $ageDate->format('Y'),
                'dasha' => $period['currentDasha'] ?? '',
                'matchedLaknam' => $videoLookup['matchedLaknam'] ?? '',
                'position' => $period['position'] ?? '',
                'excelRowNumber' => $videoLookup['excelRowNumber'] ?? '',
                'effectiveStartYear' => $videoLookup['effectiveStartYear'] ?? '',
                'yearSlot' => $videoLookup['yearSlot'] ?? '',
                'sourceFile' => $videoLookup['sourceFile'] ?? '',
                'sourceSheet' => $videoLookup['sourceSheet'] ?? '',
                'videoCodes' => $videoLookup['videoIds'] ?? [],
                'videoCode' => isset($videoLookup['videoIds']) ? implode(', ', $videoLookup['videoIds']) : '',
                'message' => $period ? ($videoLookup['message'] ?? '') : 'No matching dasha period',
            ];
        }

        return [
            'input' => [
                'name' => $input['name'],
                'dob' => $input['dob'],
                'placeOfBirth' => $input['placeOfBirth'],
            ],
            'backendResult' => [
                'currentAge' => $currentAge,
                'currentLaknam' => $currentLaknam,
                'rasi' => $rasi,
                'nakshatra' => $nakshatra,
                'dashaPeriods' => $dashaPeriods,
            ],
            'introVideoNumber' => $this->introVideoNumber($currentLaknam, $rasi, $nakshatra),
            'rows' => $rows,
        ];
    }

    private function introVideoNumber(string $laknam, string $rasi, string $nakshatra): string
    {
        $workbookLaknam = $this->workbookName($laknam);
        $workbookRasi = $this->workbookName($rasi);
        $workbookNakshatra = $this->workbookName($nakshatra);
        $laknamIndex = array_search($workbookLaknam, self::LAGNAMS, true);
        $rowIndex = collect(self::RASI_NAKSHATRA_ROWS)->search(fn ($row) => $row[0] === $workbookRasi && $row[1] === $workbookNakshatra);

        if ($laknamIndex === false || $rowIndex === false) {
            return '';
        }

        return (string) (($laknamIndex * count(self::RASI_NAKSHATRA_ROWS)) + $rowIndex + 1);
    }

    private function pastVideoLookup(int $age, int $year, string $laknam, array $period): array
    {
        $ageFile = collect(self::AGE_FILES)->first(fn ($item) => $age >= $item['minAge'] && $age <= $item['maxAge']);
        if (! $ageFile) {
            return ['videoIds' => [], 'message' => 'No age workbook found'];
        }

        $sourceSheet = self::DASHA_SHEET_MAP[strtoupper($period['currentDasha'])] ?? strtoupper($period['currentDasha']);

        $normalizedLaknam = self::PAST_LAGNAM_MAP[$laknam] ?? $laknam;
        $lagnamIndex = array_search($normalizedLaknam, self::PAST_LAGNAMS, true);
        if ($lagnamIndex === false) {
            return ['videoIds' => [], 'sourceFile' => $ageFile['fileName'], 'sourceSheet' => $sourceSheet, 'message' => "No lagnam row found for {$laknam}"];
        }

        $path = base_path("data/past/{$ageFile['fileName']}");
        if (! is_file($path)) {
            return ['videoIds' => [], 'sourceFile' => $ageFile['fileName'], 'sourceSheet' => $sourceSheet, 'message' => "{$ageFile['fileName']} file not found"];
        }

        if (! $this->xlsxSheetPath($path, $sourceSheet)) {
            return ['videoIds' => [], 'sourceFile' => $ageFile['fileName'], 'sourceSheet' => $sourceSheet, 'message' => "{$sourceSheet} sheet not found in {$ageFile['fileName']}"];
        }

        $excelRow = $this->pastExcelRow($ageFile, $sourceSheet, $lagnamIndex, (string) $period['position']);
        if (! $excelRow) {
            return ['videoIds' => [], 'sourceFile' => $ageFile['fileName'], 'sourceSheet' => $sourceSheet, 'message' => 'Position is outside the Excel range'];
        }

        $dashaStart = $this->parseDateTime($period['startDateTime']);
        $effectiveStartYear = $this->dashaEffectiveStartYear($dashaStart);
        $matchedCell = collect($excelRow['cells'])->first(fn ($cell) => $this->isYearInShiftedSlot($year, $cell['yearSlot'], $effectiveStartYear));

        if (! $matchedCell) {
            return ['videoIds' => [], 'sourceFile' => $ageFile['fileName'], 'sourceSheet' => $sourceSheet, 'message' => "No mapped dasha year slot for {$year}"];
        }

        return [
            'videoIds' => $this->splitVideoIds($matchedCell['videoId']),
            'sourceFile' => $ageFile['fileName'],
            'sourceSheet' => $sourceSheet,
            'yearSlot' => $matchedCell['yearSlot'],
            'effectiveStartYear' => $effectiveStartYear,
            'matchedLaknam' => $excelRow['lagnam'],
            'matchedPosition' => $excelRow['position'],
            'excelRowNumber' => $excelRow['rowNumber'],
        ];
    }

    private function pastExcelRow(array $ageFile, string $sourceSheet, int $lagnamIndex, string $position): ?array
    {
        $positionIndex = ((int) $position) - 1;
        if ($positionIndex < 0) {
            return null;
        }

        $path = base_path("data/past/{$ageFile['fileName']}");
        if (! is_file($path)) {
            return null;
        }

        $rowNumber = 3 + ($lagnamIndex * 12) + $positionIndex;
        $cells = $this->readXlsxRow($path, $sourceSheet, $rowNumber);
        if (! $cells) {
            return null;
        }

        $yearVideoCells = $this->yearVideoCellsFromExcelRow($cells);

        return [
            'lagnam' => self::PAST_LAGNAMS[$lagnamIndex],
            'position' => $position,
            'rowNumber' => $rowNumber,
            'cells' => $yearVideoCells,
        ];
    }

    private function yearVideoCellsFromExcelRow(array $cells): array
    {
        ksort($cells);

        $yearVideoCells = [];
        $currentIndex = null;

        foreach ($cells as $columnIndex => $value) {
            if ($columnIndex <= 2) {
                continue;
            }

            $value = trim((string) $value);
            if ($value === '') {
                continue;
            }

            if ($this->isExcelYearSlot($value)) {
                $yearVideoCells[] = [
                    'yearSlot' => $value,
                    'videoId' => '',
                ];
                $currentIndex = array_key_last($yearVideoCells);
                continue;
            }

            if ($currentIndex === null) {
                continue;
            }

            $existingVideoId = $yearVideoCells[$currentIndex]['videoId'];
            $yearVideoCells[$currentIndex]['videoId'] = $existingVideoId === ''
                ? $value
                : "{$existingVideoId}, {$value}";
        }

        return array_values(array_filter($yearVideoCells, fn ($cell) => trim($cell['videoId']) !== ''));
    }

    private function isExcelYearSlot(string $value): bool
    {
        $parts = preg_split('/\s*-\s*/', trim($value));
        if (! $parts || count($parts) > 2) {
            return false;
        }

        $currentYear = Carbon::now()->year;
        $minimumYear = $currentYear - 100;
        $maximumYear = $currentYear + 100;

        foreach ($parts as $part) {
            if (! preg_match('/^\d{4}$/', $part)) {
                return false;
            }

            $year = (int) $part;
            if ($year < $minimumYear || $year > $maximumYear) {
                return false;
            }
        }

        return true;
    }

    private function readXlsxRow(string $path, string $sheetName, int $rowNumber): ?array
    {
        $sharedStrings = $this->readXlsxSharedStrings($path);
        $sheetPath = $this->xlsxSheetPath($path, $sheetName);
        if (! $sheetPath) {
            return null;
        }

        $sheetXml = $this->xlsxEntry($path, $sheetPath);
        if (! $sheetXml) {
            return null;
        }

        $worksheet = simplexml_load_string($sheetXml);
        if (! $worksheet) {
            return null;
        }

        $worksheet->registerXPathNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main');
        $rows = $worksheet->xpath("//x:sheetData/x:row[@r='{$rowNumber}']");
        if (! $rows || ! isset($rows[0])) {
            return null;
        }

        $cells = [];
        foreach ($rows[0]->children('http://schemas.openxmlformats.org/spreadsheetml/2006/main')->c as $cell) {
            $attributes = $cell->attributes();
            $reference = (string) ($attributes['r'] ?? '');
            $columnName = preg_replace('/\d+/', '', $reference);
            $columnIndex = $this->excelColumnIndex($columnName);
            if ($columnIndex < 1) {
                continue;
            }

            $type = (string) ($attributes['t'] ?? '');
            $value = (string) ($cell->v ?? '');
            if ($type === 's') {
                $value = $sharedStrings[(int) $value] ?? '';
            } elseif ($type === 'inlineStr') {
                $value = (string) ($cell->is->t ?? '');
            }

            $cells[$columnIndex] = $value;
        }

        return $cells;
    }

    private function readXlsxSharedStrings(string $path): array
    {
        $xml = $this->xlsxEntry($path, 'xl/sharedStrings.xml');
        if (! $xml) {
            return [];
        }

        $sharedStrings = simplexml_load_string($xml);
        if (! $sharedStrings) {
            return [];
        }

        $values = [];
        $sharedStrings->registerXPathNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main');
        foreach ($sharedStrings->xpath('//x:si') ?: [] as $item) {
            if (isset($item->t)) {
                $values[] = (string) $item->t;
                continue;
            }

            $text = '';
            foreach ($item->children('http://schemas.openxmlformats.org/spreadsheetml/2006/main')->r as $run) {
                $text .= (string) ($run->t ?? '');
            }
            $values[] = $text;
        }

        return $values;
    }

    private function xlsxSheetPath(string $path, string $sheetName): ?string
    {
        $workbookXml = $this->xlsxEntry($path, 'xl/workbook.xml');
        $relsXml = $this->xlsxEntry($path, 'xl/_rels/workbook.xml.rels');
        if (! $workbookXml || ! $relsXml) {
            return null;
        }

        $workbook = simplexml_load_string($workbookXml);
        $relationships = simplexml_load_string($relsXml);
        if (! $workbook || ! $relationships) {
            return null;
        }

        $workbook->registerXPathNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main');
        $workbook->registerXPathNamespace('r', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships');
        $sheets = $workbook->xpath('//x:sheets/x:sheet');
        $relationshipId = null;

        foreach ($sheets as $sheet) {
            $attributes = $sheet->attributes();
            if (strcasecmp((string) ($attributes['name'] ?? ''), $sheetName) !== 0) {
                continue;
            }

            $relationshipAttributes = $sheet->attributes('http://schemas.openxmlformats.org/officeDocument/2006/relationships');
            $relationshipId = (string) ($relationshipAttributes['id'] ?? '');
            break;
        }

        if (! $relationshipId) {
            return null;
        }

        $relationships->registerXPathNamespace('r', 'http://schemas.openxmlformats.org/package/2006/relationships');
        foreach ($relationships->xpath('//r:Relationship') ?: [] as $relationship) {
            $attributes = $relationship->attributes();
            if ((string) ($attributes['Id'] ?? '') !== $relationshipId) {
                continue;
            }

            $target = (string) ($attributes['Target'] ?? '');
            return str_starts_with($target, '/') ? ltrim($target, '/') : "xl/{$target}";
        }

        return null;
    }

    private function xlsxEntry(string $path, string $entryName): ?string
    {
        $contents = file_get_contents($path);
        if ($contents === false) {
            return null;
        }

        $entryName = str_replace('\\', '/', $entryName);
        $eocdOffset = strrpos($contents, "PK\x05\x06");
        if ($eocdOffset === false) {
            return null;
        }

        $eocd = unpack('vdisk/vstartDisk/ventriesDisk/ventries/VcentralSize/VcentralOffset/vcommentLength', substr($contents, $eocdOffset + 4, 18));
        if (! $eocd || ! isset($eocd['centralOffset'], $eocd['centralSize'])) {
            return null;
        }

        $offset = $eocd['centralOffset'];
        $end = $offset + $eocd['centralSize'];

        while ($offset < $end && substr($contents, $offset, 4) === "PK\x01\x02") {
            $header = unpack(
                'vversionMade/vversionNeeded/vflags/vmethod/vtime/vdate/Vcrc/VcompressedSize/VuncompressedSize/vnameLength/vextraLength/vcommentLength/vdisk/vinternal/Vexternal/VlocalOffset',
                substr($contents, $offset + 4, 42)
            );

            if (! $header) {
                return null;
            }

            $nameStart = $offset + 46;
            $name = substr($contents, $nameStart, $header['nameLength']);
            $nextOffset = $nameStart + $header['nameLength'] + $header['extraLength'] + $header['commentLength'];

            if ($name !== $entryName) {
                $offset = $nextOffset;
                continue;
            }

            $localOffset = $header['localOffset'];
            if (substr($contents, $localOffset, 4) !== "PK\x03\x04") {
                return null;
            }

            $localHeader = unpack('vversion/vflags/vmethod/vtime/vdate/Vcrc/VcompressedSize/VuncompressedSize/vnameLength/vextraLength', substr($contents, $localOffset + 4, 26));
            if (! $localHeader) {
                return null;
            }

            $dataStart = $localOffset + 30 + $localHeader['nameLength'] + $localHeader['extraLength'];
            $compressedData = substr($contents, $dataStart, $header['compressedSize']);

            if ($header['method'] === 0) {
                return $compressedData;
            }

            if ($header['method'] === 8) {
                $data = gzinflate($compressedData);
                return $data === false ? null : $data;
            }

            return null;
        }

        return null;
    }

    private function excelColumnIndex(string $columnName): int
    {
        $index = 0;
        foreach (str_split(strtoupper($columnName)) as $letter) {
            if ($letter < 'A' || $letter > 'Z') {
                return 0;
            }
            $index = ($index * 26) + (ord($letter) - 64);
        }

        return $index;
    }

    private function parseDateTime(string $value): Carbon
    {
        return Carbon::createFromFormat('j-n-Y G:i', trim($value));
    }

    private function currentAge(Carbon $dob): int
    {
        return $dob->age;
    }

    private function findDashaPeriod(Carbon $ageDate, array $periods): ?array
    {
        foreach ($periods as $period) {
            $start = $this->parseDateTime($period['startDateTime']);
            $end = $this->parseDateTime($period['endDateTime']);

            if ($ageDate->betweenIncluded($start, $end)) {
                return $period;
            }
        }

        return null;
    }

    private function workbookName(string $value): string
    {
        return self::NAME_MAP[$value] ?? $value;
    }

    private function rotate(array $items, int $offset): array
    {
        return array_merge(array_slice($items, $offset), array_slice($items, 0, $offset));
    }

    private function dashaEffectiveStartYear(Carbon $date): int
    {
        $april30 = Carbon::create($date->year, 4, 30, 23, 59, 59, $date->timezone);

        return $date->lessThanOrEqualTo($april30) ? $date->year : $date->year + 1;
    }

    private function isYearInShiftedSlot(int $year, string $slot, int $effectiveStartYear): bool
    {
        $parts = array_map(fn ($item) => (int) trim($item), explode('-', $slot));
        $shiftedParts = array_map(fn ($slotYear) => $effectiveStartYear + ($slotYear - 2007), $parts);

        if (count($shiftedParts) === 1) {
            return $year === $shiftedParts[0];
        }

        return $year >= $shiftedParts[0] && $year <= $shiftedParts[1];
    }

    private function splitVideoIds(string $value): array
    {
        return array_values(array_filter(preg_split('/[,\\s\\/|]+/', $value) ?: []));
    }
}
