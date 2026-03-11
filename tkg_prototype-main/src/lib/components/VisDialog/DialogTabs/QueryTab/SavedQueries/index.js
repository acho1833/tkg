export {SavedQueries} from './SavedQueries.react';

// ID keys will be added dynamically
export const SAVED_QUERIES = [
    {
        value: 'When do people congregate at coffee shops or for meals?',
        options: [
            {
                value: `match (p:Person) -[:took_a]-> (t:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l:Location)
where l.category in ['Coffee', 'Dining'] and
g.size >= 2
return p, g, l`,
            },
        ],
    },
    {
        value: 'Where do people go after they visit a coffee shop?',
        options: [
            {
                value: `match (p:Person) -[:took_a]-> (t:Trip) -[:departed_from]-> (:Location{category: 'Coffee'}),
(t) -[:arrived_at]-> (l:Location)
return p, t, l`,
            },
        ],
    },
    {
        value: 'When does someone make an uncharacteristic purchase for them?',
        options: [
            {
                value: `match (p:Person) -[:made_a]-> (b:Purchase) -[:made_at]-> (l:Location)
return p, b, l`,
            },
            {
                value: `match (p:Person) -[:made_a]-> (b:Purchase) -[:made_at]-> (l:Location)
with p as p, avg(b.price) as avg_price, stDev(b.price) as std_price, l as l
match (p) -[:made_a]-> (b:Purchase) -[:made_at]-> (l)
where b.price > avg_price + std_price*2.5
return p, b, l`,
            },
        ],
    },
    {
        value: 'When and where did Hennie Osvaldo, Isia Vann, Inga Ferro, Loreto Bodrogi, and/or Minke Mies meet, and who was at each meeting?',
        options: [
            {
                value: `match path1=((p1:Person) -[:took_a]-> (:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (:Location)),
    path2=((p2:Person) -[:took_a]-> (:Trip) -[:attended]-> (g)),
    path3=((:Person) -[:took_a]-> (:Trip) -[:attended]-> (g))
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    g.size >= 2
return path1, path2, path3`,
            },
            {
                value: `match (p1:Person) -[:took_a]-> (:Trip) -[:attended]-> (g:Gathering) <-[:attended]- (:Trip) <-[:took_a]- (p2:Person),
    (p:Person) -[:took_a]-> (:Trip) -[:attended]-> (g) -[:occurred_at]-> (l:Location)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    l.category <> 'GASTech' and
    g.size >= 2
return p, g, l`,
            },
        ],
    },
    {
        value: 'Between Hennie Osvaldo, Isia Vann, Inga Ferro, Loreto Bodrogi, and Minke Mies, who joined the group in what order?',
        options: [
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:attended]-> (g:Gathering), (p2:Person) -[:took_a]-> (t2:Trip) -[:attended]-> (g)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    g.size >= 2
return p1, t1, g, p2, t2`,
            },
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:attended]-> (g:Gathering), (p2:Person) -[:took_a]-> (t2:Trip) -[:attended]-> (g)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    g.size >= 2 and g.size <= 5
return p1, t1, g`,
            },
        ],
    },
    {
        value: 'What did the missing GASTech employees (Rachel Pantanal, Ingrid Barranco, Ada Campo-Corrente, Orhan Strum, and Willem Vasco-Pais) have or do in common?',
        options: [
            {
                value: `match (p:Person) -[:took_a]-> (t:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l1:Location)
match (p) -[:made_a]-> (b:Purchase) -[:made_at]-> (l2:Location)
where p.FullName in ['Pantanal, Rachel', 'Barranco, Ingrid', 'Campo-Corrente, Ada', 'Strum, Orhan', 'Vasco-Pais, Willem'] and
g.size >= 2
return p, t, g, l1, b, l2`,
            },
        ],
    },
    {
        value: 'What are the differences in behavior between week 1 and 2 for security employees?',
        options: [
            {
                value: `match (p:Person{CurrentEmploymentType: 'Security'}) -[:took_a]-> (t:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l1:Location)
match (p) -[:made_a]-> (b:Purchase) -[:made_at]-> (l2:Location)
where g.size >= 2
return p, t, g, l1, b, l2`,
            },
            {
                value: `match (p:Person{CurrentEmploymentType: 'Security'}) -[:took_a]-> (t:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l1:Location)
match (p) -[:made_a]-> (b:Purchase) -[:made_at]-> (l2:Location)
where g.size >= 2
return p, t, g, l1, b, l2`,
            },
        ],
    },
    {
        value: "When did someone make a purchase at a location they were not at at that time, and where was the purchase made? (Frydo's)",
        options: [
            {
                value: `match (p:Person) -[:made_a]-> (b:Purchase) -[:made_at]-> (l:Location)
where not exists ((p) -[:took_a]-> (:Trip) <-[:happened_with]- (b))
return p, b, l`,
            },
        ],
    },
    {
        value: "When was someone at someone else's house that they were not friends with?",
        options: [
            {
                value: `match (p1:Person) -[:took_a]-> (t:Trip) -[:arrived_at]-> (l:Location) <-[:resides_at]- (p2:Person)
where not exists ((p1) -[:is_friends_with]-> (p2)) and 
    p1 <> p2
return p1, t, l, p2`,
            },
            {
                value: `match (p1:Person) -[:took_a]-> (t:Trip) -[:arrived_at]-> (l:Location) <-[:resides_at]- (p2:Person)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1 <> p2 and
    not exists ((p1) -[:is_friends_with]-> (p2))
return p1, t, l`,
            },
        ],
    },
    {
        value: "When did Hennie Osvaldo, Isia Vann, Inga Ferro, Loreto Bodrogi, and/or Minke Mies go to someone's home while they were not at home?",
        options: [
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:arrived_at]-> (l:Location) <-[:resides_at]- (p2:Person)
match (p2) -[:took_a]-> (t2:Trip) -[:arrived_at]-> (l)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and 
    p1 <> p2
return p1, t1, l, p2, t2`,
            },
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l:Location) <-[:resides_at]- (p2:Person)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and 
    p1 <> p2 and 
    not exists((p2) -[:took_a]-> (:Trip) -[:attended]-> (g))
return p1, t1, l, p2`,
            },
        ],
    },
    {
        value: 'In the week leading up to the disappearance of the GASTech employees, who else were Hennie Osvaldo, Isia Vann, Inga Ferro, Loreto Bodrogi, and Minke Mies associating with?',
        options: [
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:arrived_at]-> (l:Location), (t1) -[:attended]-> (g:Gathering),
(p2:Person) -[:took_a]-> (t2:Trip) -[:arrived_at]-> (l), (t2) -[:attended]-> (g)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    g.size >= 2
return p1, t1, l, g, p2, t2`,
            },
            {
                value: `match (p1:Person) -[:took_a]-> (t1:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l:Location),
(p2:Person) -[:took_a]-> (t2:Trip) -[:attended]-> (g)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p1.FullName <> p2.FullName and
    g.size >= 2 and
    l.category <> 'GASTech'
return p2, g, l`,
            },
        ],
    },
    {
        value: 'In the week leading up to the disappearance of the GASTech employees, did Hennie Osvaldo, Isia Vann, Inga Ferro, Loreto Bodrogi, and/or Minke Mies take a trip to the same location but did not meet there?',
        options: [
            {
                value: `match (p1:Person)-[:took_a]->(t1:Trip)-[:arrived_at]->(l:Location) <-[:arrived_at]- (t2:Trip) <-[:took_a]- (p2:Person)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and 
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and 
    p1 <> p2 and
    not exists ((t1)-[:attended]->(:Gathering)<-[:attended]-(t2))
return p1, t1, p2, t2, l`,
            },
            {
                value: `match (p1:Person)-[:took_a]->(t1:Trip) -[:attended]-> (g:Gathering) -[:occurred_at]-> (l:Location), (p2:Person)
where p1.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and
    p2.FullName in ['Osvaldo, Hennie', 'Vann, Isia', 'Ferro, Inga', 'Bodrogi, Loreto', 'Mies, Minke'] and 
    not exists ((p2) -[:took_a] -> (:Trip) -[:attended]-> (g))
return p1, t1, g, l`,
            },
        ],
    },
];
