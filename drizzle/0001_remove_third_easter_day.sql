-- Custom SQL migration file, put your code below! --
DELETE FROM `variable_legal_holiday_dates`
WHERE `definitionId` IN (
    SELECT `id`
    FROM `variable_legal_holiday_definitions`
    WHERE `name` = 'A treia zi de Paște'
);
--> statement-breakpoint
DELETE FROM `variable_legal_holiday_definitions`
WHERE `name` = 'A treia zi de Paște';
