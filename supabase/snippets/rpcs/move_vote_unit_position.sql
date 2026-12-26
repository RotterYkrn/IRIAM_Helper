DROP function if exists move_vote_unit_position cascade;
DROP TYPE IF EXISTS move_vote_unit_position_args_unit cascade;

create type move_vote_unit_position_args_unit as (
    id uuid,
    position integer
);

create function move_vote_unit_position(
    p_project_id uuid,
    p_units move_vote_unit_position_args_unit[]
)
returns uuid
language plpgsql
SET search_path = public
as $$
declare
    v_unit move_vote_unit_position_args_unit;
begin

    foreach v_unit in array p_units
    loop
        update endurance_units
        set 
            position = v_unit.position,
            updated_at = now()
        where id = v_unit.id
            and project_id = p_project_id;
    end loop;
    
    return p_project_id;
end;
$$;
