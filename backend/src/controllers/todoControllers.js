const get_tasks = async (req, res, next) => {
    try {
        let { status, sort, order, page, limit, search } = req.query;
        let page_num = 1;
        if (page !== null && page !== undefined && !isNaN(parseInt(page))) {
            page_num = parseInt(page);
        }
        let limit_num = 10;
        if (limit !== null && limit !== undefined && !isNaN(parseInt(limit))) {
            limit_num = parseInt(limit);
        }
        let skip = (page_num - 1) * limit_num;
        const where = {};
        const now = new Date();
        
        if (status === 'overdue') {
            where.deadline = { lt: now };
            where.status = { not: "completed" };
        } else if (status === 'dueSoon') {
            let last_three_days = new Date();
            last_three_days.setDate(now.getDate() + 3);
            where.deadline = { gte: now, lte: last_three_days };
        }else if(status === "active"){
            where.deadline = {gte: now};
            where.status = {not: "completed"};
        }else if (status !== null && status !== undefined) {
            where.status = status;
        }

        if (search !== null && search !== undefined) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } }
            ];
        }

        let sort_by = "createdAt";
        if (sort !== null && sort !== undefined) {
            sort_by = sort;
        }
        let sort_order = "asc";
        if (order === "desc") {
            sort_order = "desc";
        }
        let order_by = {};
        if (sort_by === "deadline") {
            order_by = { deadline: sort_order };
        } else if (sort_by === "title") {
            order_by = { title: sort_order };
        } else {
            order_by = { createdAt: sort_order };
        }

        const todos = await prisma.todo.findMany({
            where,
            orderBy: order_by,
            skip: skip,
            take: limit_num
        });

        const todos_with_remaining_days = todos.map(todo => {
            let remaining_days = null;
            if(todo.deadline !== null && todo.deadline !== undefined){
                const deadline_date = new Date(todo.deadline);
                const lasted_time = deadline_date - now;
                remaining_days = Math.ceil(lasted_time/ (1000*60*60*24));
                if(remaining_days < 0){
                    remaining_days = 0;
                }
            }
            return {
                ...todo, 
                remaining_days: remaining_days
            }
        })

        const total_todos = await prisma.todo.count({ where });

        res.status(200).json({
            success: true,
            data: todos_with_remaining_days,
            pagination: {
                total: total_todos,
                page: page_num,
                limit: limit_num,
                total_pages: Math.ceil(total_todos / limit_num)
            }
        });

    } catch (error) {
        next(error);
    }
}