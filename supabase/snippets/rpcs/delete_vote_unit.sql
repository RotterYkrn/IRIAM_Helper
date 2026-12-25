DROP function if exists delete_vote_unit cascade;
DROP TYPE IF EXISTS delete_vote_unit_args_unit cascade;

create type delete_vote_unit_args_unit as (
    id uuid,
    position integer
);

create function delete_vote_unit(
    p_project_id uuid,
    p_units delete_vote_unit_args_unit[]
)
returns uuid
language plpgsql
SET search_path = public
as $$
declare
    v_unit delete_vote_unit_args_unit;
    -- v_result delete_vote_unit_returns;
begin

    delete from endurance_units
    where project_id = p_project_id
        and id not in (
            select (v.id)::uuid
            from unnest(p_units) as v
            where (v.id)::uuid is not null
        );

    foreach v_unit in array p_units
    loop
        update endurance_units
        set 
            position = v_unit.position,
            updated_at = now()
        where id = v_unit.id
            and project_id = p_project_id;
    end loop;

    -- select *
    -- into v_result
    -- from delete_vote_unit_returns
    -- where project_id = p_project_id;

    return p_project_id;
end;
$$;
