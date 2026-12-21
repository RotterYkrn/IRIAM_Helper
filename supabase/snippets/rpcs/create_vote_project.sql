DROP function IF EXISTS create_vote_project cascade;
DROP TYPE IF EXISTS create_vote_unit_args cascade;

-- create type create_vote_unit_args as (
--     position integer,
--     label text
-- );

create function create_vote_project (
    p_title text
    -- p_units create_vote_unit_args[]
)
returns uuid
language plpgsql
SET search_path = public
as $$
declare
    v_project_id uuid;
    -- v_unit create_vote_unit_args;
begin
    -- projects 作成
    insert into projects (
        title,
        type,
        status
    )
    values (
        p_title,
        'vote',
        'scheduled'
    )
    returning id into v_project_id;
    
    -- endurance_units
    -- foreach v_unit in array p_units
    -- loop
    --     insert into endurance_units (
    --         project_id,
    --         position,
    --         label,
    --         target_count
    --     )
    --     values (
    --         v_project_id,
    --         v_unit.position,
    --         v_unit.label,
    --         0
    --     );
    -- end loop;

    return v_project_id;
end;
$$;

