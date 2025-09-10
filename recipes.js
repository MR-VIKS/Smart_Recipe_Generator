const recipeDatabase = [
    // 50 Indian Recipes
    {
        title: "Butter Chicken (Murgh Makhani)",
        ingredients: ["chicken", "yogurt", "tomato puree", "cream", "butter", "ginger", "garlic", "garam masala"],
        instructions: ["Marinate chicken in yogurt and spices for at least 1 hour.", "Grill or pan-fry the chicken until cooked through.", "In a separate pan, heat butter and cook ginger-garlic paste.", "Add tomato puree and cook until it thickens.", "Add cream, garam masala, and the cooked chicken.", "Simmer for 10 minutes and serve hot."],
        nutrition: { calories: "450", protein: "30g", fat: "32g", carbs: "8g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 50
    },
    {
        title: "Paneer Butter Masala",
        ingredients: ["paneer", "onion", "tomato", "cashews", "cream", "butter", "ginger", "garlic"],
        instructions: ["Sauté onions, tomatoes, ginger, garlic, and cashews until soft. Blend to a smooth paste.", "In a pan, heat butter, add the paste and cook until fragrant.", "Add spices like turmeric, red chili powder, and garam masala.", "Add water or milk to create a gravy, then add paneer cubes.", "Simmer for 5-7 minutes and finish with a swirl of cream."],
        nutrition: { calories: "400", protein: "18g", fat: "30g", carbs: "15g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 45
    },
    {
        title: "Dal Makhani",
        ingredients: ["black lentils (urad dal)", "kidney beans (rajma)", "onion", "tomato", "butter", "cream", "ginger", "garlic"],
        instructions: ["Soak lentils and kidney beans overnight. Pressure cook until very soft.", "Mash the lentils slightly to create a creamy texture.", "Prepare a tadka with butter, cumin seeds, onions, ginger, garlic, and tomatoes.", "Add the cooked lentils to the tadka, season with spices, and simmer on low heat for at least 30 minutes.", "Finish with cream and a knob of butter."],
        nutrition: { calories: "350", protein: "15g", fat: "20g", carbs: "30g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 90
    },
    {
        title: "Chicken Biryani",
        ingredients: ["basmati rice", "chicken", "yogurt", "onion", "tomato", "biryani masala", "mint leaves", "coriander leaves"],
        instructions: ["Marinate chicken with yogurt and biryani masala.", "Par-cook basmati rice until 70% done.", "In a heavy-bottomed pot, layer the marinated chicken and par-cooked rice.", "Top with fried onions, mint, and coriander.", "Cover and cook on low heat (dum) for 25-30 minutes until rice and chicken are fully cooked."],
        nutrition: { calories: "550", protein: "35g", fat: "20g", carbs: "50g" },
        dietary: [],
        difficulty: "Hard",
        time: 75
    },
    {
        title: "Palak Paneer",
        ingredients: ["paneer", "spinach", "onion", "tomato", "ginger", "garlic", "cream"],
        instructions: ["Blanch spinach and puree it.", "Sauté chopped onions, ginger, and garlic.", "Add tomato puree and cook until oil separates.", "Add spinach puree and spices.", "Add paneer cubes and simmer for a few minutes.", "Stir in cream before serving."],
        nutrition: { calories: "300", protein: "15g", fat: "22g", carbs: "10g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 40
    },
    {
        title: "Chole (Chickpea Curry)",
        ingredients: ["chickpeas", "onion", "tomato", "ginger", "garlic", "chole masala"],
        instructions: ["Soak chickpeas overnight and boil until soft.", "Make a masala with onions, tomatoes, ginger, and garlic.", "Add chole masala and other spices.", "Add the boiled chickpeas and simmer.", "Garnish with coriander leaves."],
        nutrition: { calories: "250", protein: "10g", fat: "8g", carbs: "35g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 60
    },
    {
        title: "Aloo Gobi",
        ingredients: ["potatoes", "cauliflower", "onion", "tomato", "turmeric", "cumin seeds"],
        instructions: ["Heat oil and temper with cumin seeds.", "Sauté onions until golden.", "Add potatoes and cauliflower florets and cook for a few minutes.", "Add turmeric, chili powder, and salt.", "Cover and cook until vegetables are tender, stirring occasionally."],
        nutrition: { calories: "180", protein: "5g", fat: "7g", carbs: "25g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 30
    },
    {
        title: "Rogan Josh",
        ingredients: ["lamb", "yogurt", "onion", "fennel powder", "ginger powder", "Kashmiri red chili"],
        instructions: ["Brown the lamb pieces in oil.", "In a separate bowl, whisk yogurt with spices.", "Add the spiced yogurt to the lamb and cook on low heat.", "Add water and simmer until the lamb is tender and the gravy is rich and red.", "The color comes from the Kashmiri chili, which is mild in heat."],
        nutrition: { calories: "450", protein: "40g", fat: "28g", carbs: "10g" },
        dietary: ["gluten-free"],
        difficulty: "Hard",
        time: 120
    },
    {
        title: "Masala Dosa",
        ingredients: ["dosa batter", "potatoes", "onion", "mustard seeds", "turmeric", "green chilies"],
        instructions: ["Prepare the potato filling by boiling and mashing potatoes. Sauté with mustard seeds, onions, turmeric, and green chilies.", "Heat a non-stick tawa or griddle. Pour a ladleful of dosa batter and spread it in a circular motion.", "Drizzle some oil or ghee. Cook until the underside is golden and crisp.", "Place a portion of the potato filling in the center and fold the dosa."],
        nutrition: { calories: "300", protein: "8g", fat: "10g", carbs: "45g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Medium",
        time: 25
    },
    {
        title: "Samosa",
        ingredients: ["all-purpose flour (maida)", "potatoes", "peas", "cumin seeds", "coriander powder"],
        instructions: ["Make a stiff dough with flour, water, salt, and oil. Let it rest.", "Prepare the filling with boiled potatoes, peas, and spices.", "Roll out small discs from the dough, cut in half, and form into cones.", "Fill the cones with the potato mixture and seal the edges.", "Deep fry on low to medium heat until golden and crisp."],
        nutrition: { calories: "260", protein: "5g", fat: "15g", carbs: "28g" },
        dietary: ["vegetarian", "vegan"],
        difficulty: "Hard",
        time: 60
    },
    {
        title: "Goan Fish Curry",
        ingredients: ["fish", "coconut", "red chilies", "tamarind", "turmeric", "coriander seeds"],
        instructions: ["Grind coconut, red chilies, coriander seeds, and turmeric into a fine paste.", "In a pan, bring the ground paste to a boil with water and tamarind extract.", "Gently slide in the fish pieces and cook until the fish is done and the gravy thickens.", "Do not over-stir, as it may break the fish."],
        nutrition: { calories: "350", protein: "25g", fat: "22g", carbs: "10g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 35
    },
    {
        title: "Dhokla",
        ingredients: ["gram flour (besan)", "yogurt", "eno fruit salt", "mustard seeds", "curry leaves", "green chilies"],
        instructions: ["Make a smooth batter with gram flour, yogurt, water, and turmeric. Let it ferment for a few hours.", "Just before steaming, add Eno fruit salt and mix well.", "Pour the batter into a greased steaming pan and steam for 15-20 minutes.", "Prepare a tempering with oil, mustard seeds, curry leaves, and green chilies. Pour over the steamed dhokla.", "Cut into squares and serve."],
        nutrition: { calories: "150", protein: "8g", fat: "6g", carbs: "18g" },
        dietary: ["vegetarian"],
        difficulty: "Medium",
        time: 40
    },
    {
        title: "Malai Kofta",
        ingredients: ["potatoes", "paneer", "cashews", "raisins", "cream", "tomato"],
        instructions: ["Make koftas (dumplings) from mashed potatoes, grated paneer, cashews, and raisins. Deep fry until golden.", "Prepare a rich, creamy gravy with a base of onion, tomato, and cashew paste.", "Simmer the gravy until it thickens.", "Just before serving, gently place the koftas in the gravy."],
        nutrition: { calories: "450", protein: "15g", fat: "35g", carbs: "20g" },
        dietary: ["vegetarian"],
        difficulty: "Hard",
        time: 60
    },
    {
        title: "Pav Bhaji",
        ingredients: ["potatoes", "peas", "cauliflower", "capsicum", "onion", "tomato", "pav bhaji masala", "pav (bread rolls)"],
        instructions: ["Boil and mash a mix of vegetables like potatoes, peas, and cauliflower.", "In a large pan, sauté onions, capsicum, and tomatoes. Add pav bhaji masala.", "Add the mashed vegetables, season with salt, and mash everything together in the pan.", "Simmer for 10-15 minutes, adding water to adjust consistency.", "Serve the hot bhaji with buttered and toasted pav."],
        nutrition: { calories: "400", protein: "10g", fat: "15g", carbs: "55g" },
        dietary: ["vegetarian"],
        difficulty: "Easy",
        time: 45
    },
    {
        title: "Chicken Korma",
        ingredients: ["chicken", "yogurt", "cashews", "almonds", "onion", "cardamom", "kewra water"],
        instructions: ["Make a paste of fried onions, yogurt, cashews, and almonds.", "Sauté whole spices in ghee or oil.", "Add chicken pieces and sear them.", "Add the prepared paste and cook until the oil separates.", "Add water for gravy, season, and simmer until chicken is tender.", "Finish with a few drops of kewra water for fragrance."],
        nutrition: { calories: "480", protein: "35g", fat: "34g", carbs: "12g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 55
    },
    {
        title: "Rajma Masala",
        ingredients: ["kidney beans (rajma)", "onion", "tomato", "ginger", "garlic", "rajma masala"],
        instructions: ["Soak kidney beans overnight and pressure cook until soft.", "Make a masala base with sautéed onions, tomatoes, ginger, and garlic.", "Add rajma masala, turmeric, and chili powder.", "Add the cooked kidney beans along with their water.", "Simmer on low heat for 20-30 minutes for the flavors to meld."],
        nutrition: { calories: "280", protein: "12g", fat: "7g", carbs: "40g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 70
    },
    {
        title: "Baingan Bharta",
        ingredients: ["eggplant (baingan)", "onion", "tomato", "green chilies", "ginger", "coriander"],
        instructions: ["Roast the eggplant over an open flame until the skin is charred and the flesh is soft.", "Peel the charred skin, and mash the eggplant pulp.", "Sauté onions, ginger, and green chilies.", "Add tomatoes and cook until soft.", "Add the mashed eggplant, season with spices, and cook for another 5-10 minutes.", "Garnish with fresh coriander."],
        nutrition: { calories: "150", protein: "4g", fat: "8g", carbs: "18g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 40
    },
    {
        title: "Kadai Paneer",
        ingredients: ["paneer", "bell peppers (capsicum)", "onion", "tomato", "coriander seeds", "dried red chili"],
        instructions: ["Dry roast coriander seeds and dried red chilies, then coarsely grind them to make Kadai masala.", "Sauté cubed onions and bell peppers until crisp-tender.", "In the same pan, prepare a gravy with onion and tomato.", "Add the Kadai masala and other spices.", "Add the sautéed vegetables and paneer cubes. Mix well and cook for a few minutes."],
        nutrition: { calories: "350", protein: "16g", fat: "25g", carbs: "15g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 35
    },
    {
        title: "Hyderabadi Chicken Dum Biryani",
        ingredients: ["chicken", "basmati rice", "yogurt", "fried onions", "mint", "saffron", "biryani masala"],
        instructions: ["Marinate chicken in yogurt, spices, fried onions, and herbs for several hours (kacchi biryani style).", "Par-cook the basmati rice to 70% doneness.", "Layer the marinated chicken and rice in a heavy-bottomed pot (handi).", "Drizzle saffron-infused milk and ghee on top.", "Seal the pot with dough and cook on low flame (dum) for 40-50 minutes."],
        nutrition: { calories: "600", protein: "38g", fat: "25g", carbs: "55g" },
        dietary: [],
        difficulty: "Hard",
        time: 150
    },
    {
        title: "Idli Sambar",
        ingredients: ["idli batter", "pigeon peas (toor dal)", "tamarind", "sambar powder", "mixed vegetables (drumstick, carrots, pumpkin)"],
        instructions: ["Steam the idli batter in idli molds for 10-12 minutes until fluffy.", "For sambar, pressure cook pigeon peas with turmeric.", "In a separate pot, cook mixed vegetables with tamarind water and sambar powder.", "Add the cooked dal to the vegetables and bring to a boil.", "Prepare a tempering of mustard seeds, curry leaves, and asafoetida, and add it to the sambar."],
        nutrition: { calories: "250", protein: "10g", fat: "5g", carbs: "40g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Medium",
        time: 50
    },
    {
        title: "Prawn Malai Curry",
        ingredients: ["prawns", "coconut milk", "onion", "ginger", "garam masala", "turmeric"],
        instructions: ["Marinate prawns with turmeric and salt.", "Make a paste of onion and ginger.", "Sauté the paste in oil until fragrant.", "Add turmeric and chili powder.", "Stir in coconut milk and bring to a gentle simmer. Do not boil vigorously.", "Add the prawns and cook for 5-7 minutes until they turn pink and are cooked through.", "Season with garam masala."],
        nutrition: { calories: "380", protein: "25g", fat: "28g", carbs: "8g" },
        dietary: ["gluten-free"],
        difficulty: "Easy",
        time: 30
    },
    {
        title: "Vegetable Pulao",
        ingredients: ["basmati rice", "mixed vegetables (carrots, peas, beans)", "onion", "ghee", "whole spices (bay leaf, cinnamon, cloves)"],
        instructions: ["Wash and soak basmati rice for 30 minutes.", "In a pot, heat ghee and sauté whole spices.", "Add sliced onions and cook until golden.", "Add mixed vegetables and sauté for a few minutes.", "Drain the rice and add it to the pot. Stir gently.", "Add water or vegetable broth, salt, and bring to a boil. Cover and cook on low heat until rice is done."],
        nutrition: { calories: "320", protein: "7g", fat: "8g", carbs: "55g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 30
    },
    {
        title: "Chicken Tikka Masala",
        ingredients: ["chicken", "yogurt", "tandoori masala", "tomato", "onion", "cream", "cashews"],
        instructions: ["Marinate chicken chunks in yogurt and tandoori masala. Grill or bake until charred and cooked (this is chicken tikka).", "Prepare the masala gravy by blending sautéed onions, tomatoes, and cashews.", "Cook the blended paste with spices until oil separates.", "Add water or stock to form a gravy.", "Add the cooked chicken tikka pieces and simmer.", "Finish with cream and kasuri methi (dried fenugreek leaves)."],
        nutrition: { calories: "480", protein: "32g", fat: "35g", carbs: "15g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 60
    },
    {
        title: "Bhindi Masala",
        ingredients: ["okra (bhindi)", "onion", "tomato", "coriander powder", "cumin powder", "amchur (dry mango powder)"],
        instructions: ["Wash and dry okra thoroughly. Cut into desired pieces.", "Pan-fry the okra until it's cooked and no longer slimy. Set aside.", "In the same pan, sauté onions until translucent.", "Add tomatoes and cook until soft.", "Add spices like coriander, cumin, turmeric, and amchur.", "Add the fried okra, mix well with the masala, and cook for another 2-3 minutes."],
        nutrition: { calories: "180", protein: "4g", fat: "12g", carbs: "15g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 25
    },
    {
        title: "Fish Fry",
        ingredients: ["fish fillets", "ginger-garlic paste", "red chili powder", "turmeric", "rice flour"],
        instructions: ["Make a marinade paste with ginger-garlic paste, red chili powder, turmeric, salt, and a little water.", "Coat the fish fillets evenly with the marinade and let it rest for 30 minutes.", "Lightly coat the marinated fish with rice flour for crispiness.", "Shallow fry in a pan with hot oil until both sides are golden brown and the fish is cooked through."],
        nutrition: { calories: "320", protein: "28g", fat: "18g", carbs: "10g" },
        dietary: ["gluten-free"],
        difficulty: "Easy",
        time: 20
    },
    {
        title: "Gajar Ka Halwa",
        ingredients: ["carrots", "milk", "sugar", "ghee", "cardamom", "nuts (almonds, cashews)"],
        instructions: ["Grate the carrots.", "In a heavy-bottomed pan, cook the grated carrots in milk until the milk reduces and the carrots are soft.", "Add sugar and continue to cook until the mixture thickens.", "Add ghee and cook, stirring continuously, until the halwa starts to leave the sides of the pan.", "Mix in cardamom powder and fried nuts."],
        nutrition: { calories: "350", protein: "6g", fat: "18g", carbs: "45g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 60
    },
    {
        title: "Kheer (Rice Pudding)",
        ingredients: ["rice", "milk", "sugar", "cardamom", "saffron", "nuts"],
        instructions: ["Wash and soak a small amount of basmati rice.", "In a thick-bottomed pan, bring milk to a boil.", "Add the rice and cook on low heat, stirring frequently, until the rice is completely cooked and the milk has thickened.", "Add sugar, cardamom powder, and saffron.", "Cook for another 5-10 minutes.", "Garnish with sliced nuts."],
        nutrition: { calories: "300", protein: "8g", fat: "10g", carbs: "45g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Easy",
        time: 50
    },
    {
        title: "Mutton Curry",
        ingredients: ["mutton", "onion", "tomato", "yogurt", "ginger-garlic paste", "whole spices"],
        instructions: ["Sear the mutton pieces in hot oil until browned.", "Sauté whole spices, then add onions and cook until golden brown.", "Add ginger-garlic paste and cook for a minute.", "Add powdered spices and tomatoes, and cook until oil separates.", "Add whisked yogurt and the browned mutton pieces.", "Add water, cover, and pressure cook or simmer until the mutton is tender."],
        nutrition: { calories: "500", protein: "45g", fat: "35g", carbs: "10g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 90
    },
    {
        title: "Aloo Paratha",
        ingredients: ["whole wheat flour", "potatoes", "onion", "green chilies", "coriander", "spices"],
        instructions: ["Prepare a soft dough from whole wheat flour and water.", "Make the filling by mashing boiled potatoes and mixing them with finely chopped onion, chilies, coriander, and spices.", "Take a small portion of dough, roll it out slightly, place a scoop of the filling, and seal it.", "Roll out the stuffed ball into a flatbread (paratha).", "Cook on a hot tawa with ghee or oil until golden brown spots appear on both sides."],
        nutrition: { calories: "280", protein: "8g", fat: "10g", carbs: "40g" },
        dietary: ["vegetarian"],
        difficulty: "Medium",
        time: 40
    },
    {
        title: "Tandoori Chicken",
        ingredients: ["chicken", "yogurt", "tandoori masala", "ginger-garlic paste", "lemon juice"],
        instructions: ["Make deep gashes in the chicken pieces.", "Prepare a marinade with thick yogurt, tandoori masala, ginger-garlic paste, lemon juice, and salt.", "Coat the chicken thoroughly with the marinade, ensuring it gets into the gashes. Marinate for at least 4-6 hours or overnight.", "Preheat oven or grill to a high temperature.", "Cook the chicken for 20-25 minutes, basting with butter, until cooked through and charred in spots."],
        nutrition: { calories: "380", protein: "40g", fat: "22g", carbs: "5g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 30
    },
    {
        title: "Vindaloo",
        ingredients: ["pork", "vinegar", "garlic", "dried red chilies", "spices"],
        instructions: ["Make a vindaloo paste by grinding dried red chilies, garlic, and other spices with vinegar.", "Marinate the pork in this paste for several hours.", "Slow-cook the marinated pork in a pan with some onions until the meat is very tender and the gravy is thick.", "Vindaloo is known for its spicy and tangy flavor profile."],
        nutrition: { calories: "550", protein: "40g", fat: "40g", carbs: "8g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 120
    },
    {
        title: "Rasam",
        ingredients: ["tomato", "tamarind", "rasam powder", "mustard seeds", "curry leaves", "garlic"],
        instructions: ["Extract juice from tamarind. Boil tomatoes and mash them.", "In a pot, combine tamarind water, mashed tomatoes, rasam powder, and salt. Bring to a boil.", "Let it simmer for 10-15 minutes until the raw smell of tamarind is gone.", "Prepare a tempering with ghee, mustard seeds, cumin seeds, crushed garlic, and curry leaves.", "Pour the tempering over the rasam."],
        nutrition: { calories: "80", protein: "2g", fat: "4g", carbs: "10g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 20
    },
    {
        title: "Litti Chokha",
        ingredients: ["whole wheat flour", "sattu (roasted gram flour)", "eggplant", "tomato", "potato", "spices"],
        instructions: ["For litti, make a dough and stuff it with a savory sattu mixture.", "Roast the littis in a tandoor, oven, or on a grill until cooked.", "For chokha, roast eggplant, tomatoes, and potatoes until soft. Peel and mash them together.", "Mix the mashed vegetables with chopped onions, garlic, green chilies, and mustard oil.", "Dip the hot littis in ghee and serve with chokha."],
        nutrition: { calories: "450", protein: "15g", fat: "15g", carbs: "65g" },
        dietary: ["vegetarian"],
        difficulty: "Hard",
        time: 75
    },
    {
        title: "Shahi Paneer",
        ingredients: ["paneer", "yogurt", "cashews", "almonds", "onion", "cream", "saffron"],
        instructions: ["Make a white gravy base by boiling and blending onions, cashews, and almonds.", "Sauté the paste in ghee until fragrant.", "Whisk yogurt and add it to the pan, cooking until oil separates.", "Add milk or water to form a rich, creamy gravy.", "Add paneer cubes, season with white pepper and garam masala.", "Finish with saffron-infused milk and cream."],
        nutrition: { calories: "420", protein: "18g", fat: "32g", carbs: "16g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 45
    },
    {
        title: "Seekh Kebab",
        ingredients: ["minced meat (lamb or chicken)", "onion", "ginger-garlic paste", "green chilies", "coriander", "spices"],
        instructions: ["Mix minced meat with finely chopped onion, ginger-garlic paste, chilies, coriander, and powdered spices.", "Knead the mixture well until it becomes pasty.", "Moisten your hands, take a portion of the mixture, and press it around a skewer to form a long kebab.", "Grill on a barbecue or in an oven, turning occasionally, until cooked through and browned."],
        nutrition: { calories: "280", protein: "25g", fat: "18g", carbs: "5g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 40
    },
    {
        title: "Dal Tadka",
        ingredients: ["pigeon peas (toor dal)", "onion", "tomato", "ghee", "cumin seeds", "garlic", "dried red chili"],
        instructions: ["Pressure cook toor dal with turmeric and salt until soft.", "Prepare the first tadka by sautéing onions and tomatoes. Add this to the cooked dal and simmer.", "Just before serving, prepare a second tadka (the 'tadka').", "Heat ghee, add cumin seeds, chopped garlic, and a dried red chili. Let them splutter and brown.", "Pour this sizzling tadka over the dal. Cover immediately to trap the aroma."],
        nutrition: { calories: "220", protein: "10g", fat: "10g", carbs: "25g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Easy",
        time: 30
    },
    {
        title: "Mysore Pak",
        ingredients: ["gram flour (besan)", "sugar", "ghee", "water"],
        instructions: ["Roast the gram flour in a little ghee until aromatic.", "Make a sugar syrup of one-string consistency.", "Slowly add the roasted gram flour to the sugar syrup, stirring continuously to avoid lumps.", "Start adding hot, melted ghee, a little at a time, while stirring constantly.", "Continue until the mixture becomes frothy and leaves the sides of the pan.", "Pour onto a greased tray, let it cool slightly, and cut into squares."],
        nutrition: { calories: "500", protein: "6g", fat: "35g", carbs: "40g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Hard",
        time: 40
    },
    {
        title: "Rasmalai",
        ingredients: ["milk", "sugar", "lemon juice", "pistachios", "saffron", "cardamom"],
        instructions: ["Boil milk and curdle it using lemon juice to make paneer (chenna).", "Knead the chenna until smooth and form small, flat discs.", "Boil these discs in a light sugar syrup until they double in size.", "Prepare the 'rabri' by boiling milk until it reduces to half its volume. Add sugar, saffron, and cardamom.", "Squeeze the sugar syrup from the chenna discs and soak them in the cooled rabri.", "Chill for several hours and garnish with pistachios."],
        nutrition: { calories: "350", protein: "12g", fat: "18g", carbs: "35g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Hard",
        time: 90
    },
    {
        title: "Khandvi",
        ingredients: ["gram flour (besan)", "buttermilk", "ginger-chili paste", "mustard seeds", "sesame seeds", "coconut"],
        instructions: ["Make a lump-free batter of gram flour, buttermilk, and spices.", "Cook this batter on low heat, stirring continuously, until it becomes very thick.", "Quickly spread a thin layer of the hot mixture onto greased flat surfaces (like the back of a thali).", "Once it cools and sets, cut into wide strips and roll them up tightly.", "Top with a tempering of mustard seeds, sesame seeds, and garnish with coconut and coriander."],
        nutrition: { calories: "200", protein: "9g", fat: "10g", carbs: "20g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Hard",
        time: 50
    },
    {
        title: "Keema Matar",
        ingredients: ["minced meat (keema)", "peas", "onion", "tomato", "ginger-garlic paste", "whole spices"],
        instructions: ["Sauté whole spices in oil, then add onions and fry until golden.", "Add ginger-garlic paste and cook.", "Add the minced meat and cook on high heat until it's browned.", "Add powdered spices and chopped tomatoes. Cook until a thick masala is formed.", "Add green peas and a little water. Cover and cook until the peas are tender and the keema is cooked through."],
        nutrition: { calories: "400", protein: "30g", fat: "25g", carbs: "15g" },
        dietary: ["gluten-free"],
        difficulty: "Easy",
        time: 40
    },
    {
        title: "Vegetable Korma",
        ingredients: ["mixed vegetables (beans, carrots, peas, potatoes)", "coconut", "cashews", "yogurt", "onion"],
        instructions: ["Steam or boil the mixed vegetables until just tender.", "Make a korma paste by grinding coconut, cashews, green chilies, and ginger.", "Sauté onions until translucent, then add the ground paste and cook for a few minutes.", "Stir in whisked yogurt and cook until the gravy thickens.", "Add the cooked vegetables and simmer for 5 minutes.", "Season with garam masala."],
        nutrition: { calories: "300", protein: "8g", fat: "20g", carbs: "22g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Medium",
        time: 40
    },
    {
        title: "Chicken 65",
        ingredients: ["chicken", "rice flour", "cornflour", "ginger-garlic paste", "red chili", "curry leaves"],
        instructions: ["Cut chicken into small, bite-sized pieces.", "Marinate the chicken with ginger-garlic paste, chili powder, and other spices.", "Coat the chicken pieces in a mixture of rice flour and cornflour.", "Deep fry the chicken until golden and crisp.", "In a separate pan, prepare a tempering with oil, curry leaves, green chilies, and yogurt or red chili sauce.", "Toss the fried chicken in this tempering and serve immediately."],
        nutrition: { calories: "450", protein: "28g", fat: "30g", carbs: "18g" },
        dietary: [],
        difficulty: "Medium",
        time: 35
    },
    {
        title: "Lemon Rice",
        ingredients: ["cooked rice", "lemon juice", "mustard seeds", "peanuts", "curry leaves", "turmeric"],
        instructions: ["Fluff up leftover cooked rice so the grains are separate.", "Prepare a tempering by heating oil and adding mustard seeds, urad dal, chana dal, peanuts, and curry leaves.", "Once the dals are golden, add turmeric and asafoetida.", "Pour this tempering over the rice.", "Add salt and fresh lemon juice. Mix gently until everything is well combined."],
        nutrition: { calories: "350", protein: "7g", fat: "12g", carbs: "55g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 15
    },
    {
        title: "Sambar",
        ingredients: ["pigeon peas (toor dal)", "tamarind", "sambar powder", "mixed vegetables", "mustard seeds", "asafoetida"],
        instructions: ["Pressure cook toor dal until mushy.", "Cook vegetables in water with turmeric. Add tamarind extract and sambar powder, and let it boil.", "Add the cooked dal to the pot with vegetables and simmer.", "Prepare a tempering of mustard seeds, curry leaves, dried red chilies, and asafoetida in ghee or oil.", "Pour the tadka over the sambar."],
        nutrition: { calories: "180", protein: "9g", fat: "6g", carbs: "25g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 45
    },
    {
        title: "Dal Fry",
        ingredients: ["pigeon peas (toor dal)", "onion", "tomato", "garlic", "cumin seeds", "ghee"],
        instructions: ["Pressure cook dal with turmeric until soft.", "In a pan, heat ghee and add cumin seeds, chopped garlic, and onions.", "Sauté until onions are golden.", "Add tomatoes and cook until soft.", "Pour this onion-tomato masala into the cooked dal.", "Simmer for 5 minutes and garnish with coriander."],
        nutrition: { calories: "210", protein: "9g", fat: "9g", carbs: "24g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Easy",
        time: 25
    },
    {
        title: "Chicken Chettinad",
        ingredients: ["chicken", "coconut", "fennel seeds", "peppercorns", "star anise", "onion", "tomato"],
        instructions: ["Dry roast a blend of spices including peppercorns, fennel seeds, coriander seeds, and red chilies. Grind to a powder (Chettinad masala).", "Sauté onions, ginger, and garlic. Add tomatoes and cook down.", "Add the ground Chettinad masala and cook for a minute.", "Add chicken pieces and sear well.", "Add water or coconut milk and simmer until the chicken is cooked and the gravy is thick and aromatic."],
        nutrition: { calories: "460", protein: "33g", fat: "32g", carbs: "12g" },
        dietary: ["gluten-free"],
        difficulty: "Medium",
        time: 50
    },
    {
        title: "Pesarattu (Moong Dal Dosa)",
        ingredients: ["green gram (moong dal)", "rice", "ginger", "green chilies", "cumin seeds"],
        instructions: ["Soak whole green gram and a little rice overnight.", "Grind into a smooth batter with ginger, green chilies, and cumin seeds. No fermentation is needed.", "Heat a tawa, pour a ladle of batter, and spread it like a dosa.", "Optionally, top with finely chopped onions.", "Drizzle with oil and cook until crisp. Serve with ginger chutney."],
        nutrition: { calories: "220", protein: "12g", fat: "5g", carbs: "30g" },
        dietary: ["vegetarian", "vegan", "gluten-free"],
        difficulty: "Easy",
        time: 20
    },
    {
        title: "Curd Rice",
        ingredients: ["cooked rice", "yogurt", "mustard seeds", "urad dal", "curry leaves", "ginger"],
        instructions: ["Mash cooked rice slightly. Mix it with yogurt and milk (to prevent it from becoming too sour). Add salt.", "Prepare a tempering with oil, mustard seeds, urad dal, chopped ginger, green chilies, and curry leaves.", "Pour the tempering over the yogurt-rice mixture.", "Mix well. Can be served chilled or at room temperature."],
        nutrition: { calories: "280", protein: "8g", fat: "8g", carbs: "45g" },
        dietary: ["vegetarian", "gluten-free"],
        difficulty: "Easy",
        time: 10
    },
    {
        title: "Bengali Fish Curry (Macher Jhol)",
        ingredients: ["fish", "potatoes", "cauliflower", "mustard oil", "cumin seeds", "turmeric", "ginger"],
        instructions: ["Lightly fry fish steaks in mustard oil and set aside.", "In the same oil, temper with cumin seeds.", "Sauté potatoes and cauliflower florets until lightly browned.", "Make a thin gravy with water, turmeric, ginger paste, and salt.", "Bring the gravy to a boil and add the fried vegetables and fish.", "Simmer until the vegetables are tender. The gravy should be light and soupy."],
        nutrition: { calories: "300", protein: "25g", fat: "15g", carbs: "12g" },
        dietary: ["gluten-free"],
        difficulty: "Easy",
        time: 35
    },
    {
        title: "Gulab Jamun",
        ingredients: ["milk powder", "all-purpose flour (maida)", "ghee", "milk", "sugar", "cardamom", "rose water"],
        instructions: ["Make a dough with milk powder, flour, a pinch of baking soda, and ghee, using milk to bind.", "Shape the dough into small, smooth balls.", "Prepare a sugar syrup with sugar, water, cardamom, and a dash of rose water.", "Deep fry the dough balls on very low heat until they are golden brown all over.", "Drain the fried balls and immediately soak them in the warm sugar syrup for at least a couple of hours."],
        nutrition: { calories: "180", protein: "3g", fat: "8g", carbs: "25g" },
        dietary: ["vegetarian"],
        difficulty: "Medium",
        time: 45
    }
];

const substitutions = {
    "paneer": ["tofu", "halloumi"],
    "yogurt": ["coconut yogurt", "sour cream"],
    "cream": ["coconut cream", "cashew cream"],
    "butter": ["ghee", "coconut oil", "olive oil"],
    "milk": ["almond milk", "soy milk", "coconut milk"],
    "potatoes": ["sweet potatoes", "cauliflower (low-carb)"],
    "chicken": ["tofu", "paneer", "lamb", "turkey"],
    "lamb": ["beef", "chicken thigh"],
    "pork": ["chicken", "beef"],
    "prawns": ["chicken breast pieces", "fish chunks"],
    "fish": ["paneer", "tofu"],
    "basmati rice": ["quinoa", "brown rice", "cauliflower rice"],
    "all-purpose flour (maida)": ["whole wheat flour (atta)", "gluten-free flour blend"],
    "sugar": ["jaggery", "maple syrup", "honey"],
    "lemon juice": ["lime juice", "vinegar"],
    "ginger": ["ginger powder"],
    "garlic": ["garlic powder"],
    "onion": ["shallots", "leeks"],
    "cashews": ["almonds", "sunflower seeds"],
};
