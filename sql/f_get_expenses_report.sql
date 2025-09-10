create or replace function f_get_expenses_report(user_id integer)
returns json as $$
begin
	return (
		with expenses_raw as (
			select
				e.*,
				c.color,
				c."name" category_name,
				c.icon,
				c2.name currency_name,
				c2.symbol
			from expenses e
			left join categories c on e.category_id = c.id
			left join currencies c2 on e.currency::int = c2.id
			where e.user_id = f_get_expenses_report.user_id
		), expenses_ds as (
			select * from expenses_raw
			where
				date_part('month', stamp) = date_part('month', now())
				and date_part('year', stamp) = date_part('year', now())
		), general_totals as (
			select
				COUNT(id) total_expenses,
				SUM(amount) total
			from expenses_ds s
		), category_breakdown as (
			select
				d.category_id,
				c.name,
				COUNT(d.category_id) total
			from expenses_ds d
			left join categories c on c.id = d.category_id
			group by d.category_id, c.name
		), recents_expenses as (
			select
				*
			from expenses_raw 
			order by created_at desc
			limit 15
		), recent_expenses_json as (
			select json_agg(row_to_json(recents_expenses)) recent_expenses from recents_expenses
		), general_totals_json as (
			select json_agg(row_to_json(general_totals)) general_totals from general_totals
		), category_breakdown_json as (
			select json_agg(row_to_json(category_breakdown)) category_breakdown from category_breakdown
		)
		select
			json_build_object(
				'category_breakdown', category_breakdown,
				'general_totals', general_totals,
                'recent_expenses', recent_expenses
			) 
		from category_breakdown_json, general_totals_json, recent_expenses_json
	);
end;

$$ language plpgsql;