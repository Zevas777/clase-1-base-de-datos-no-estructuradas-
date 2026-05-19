///ejmplo 1
BD:"BD Frutas"
coleccion: "Frutas"
[
    {
        id_fru: 1,nom_fru:"caranbola",pre_fru:4000,nom_pai:"china",nom_est:"madura"
    },
    {
        id_fru:2,nom_fru:"ciruelas",pre_fru:2500,nom_pai:"argentina",nom_est:"fresca"
    },
    {
        id_fru:3,nom_fru:"guarana",pre_fru:1350,nom_pai:"brasil",nom_est:"fresca"
    }
]

///otra manera ejemplo 1
BD: "Furtas"
coleccion: "ESTADOS"

[{
    id_est:1,
    nom_est:"madura",
    frutas:[{nom_fru:"carambola",pre_fru:4000,nom_pai:"china"}] 
},
{
    id_est:2,
    nom_est:"fresca",
    frutas:[{nom_fru:"ciruelas",pre_fru:2500,nom_pai:"argentina"},
            {nom_fru:"guarana",pre_fru:1350,nom_pai:"brasil"}] 
}
]

///ejmplo 2 
BD: "BD PIZZAS"
coleccion:"pizzas"
[{
    id_piz: 1,
    nom_piz:"napolitana",
    pre_piz:15000,
    ingredientes:[{"queso","jamon","oregano","tomate"}]
},{
    id_piz:2,
    nom_piz:"todas las carnes",
    pre_piz:"20000",
    ingredientes:[{"carne","camarones","oregano"}]
}
]

///ejemplo 3 
BD:"DEPORTISTA"
coleccion:"deportista"
[
    {
        id_dep:1,
         nom_dep:"catalina",
         ape_dep:"osorio",
         eda_dep:24,
         suplementos:[{nom_sup:"nitro tech",nom_tip:"proteina"},
                    {nom_sup:"ensure advance",nom_tip:"proteina"},
                    {nom_sup:"hydroxy cut",nom_tip:"pre_entrenador"}]
    }
]