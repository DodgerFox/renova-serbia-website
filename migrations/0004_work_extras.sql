-- Add description and photos to work_items
alter table work_items add column if not exists description text;
alter table work_items add column if not exists photos text;
