let currentProductId = null; 
let currentUser = null;
let products = [];
let categories = ['Бег', 'Фитнес', 'Командные виды спорта', 'Туризм'];

function initData() {
    products = [
        // Бег (7 товаров)
        { id: 1, category: 'Бег', name: 'Кроссовки Nike Air Zoom', price: 7490, description: 'Легкие и дышащие, подходят для асфальта.', characteristics: 'Материал: сетка, подошва: резина', image: 'https://avatars.mds.yandex.net/get-mpic/16011298/2a000001993246ef277edcec25fd2d67acbb/orig',
          defaultReviews: [
              { author: 'Анна', rating: 5, comment: 'Кроссовки супер! В них действительно легко бежать, ноги не устают.', date: '2025-02-10' },
              { author: 'Дмитрий', rating: 4, comment: 'Отличная амортизация, но чуть узковаты в подъёме.', date: '2025-01-22' },
              { author: 'Елена', rating: 5, comment: 'Беру уже вторую пару, очень довольна.', date: '2025-03-01' }
          ] 
        },
        { id: 2, category: 'Бег', name: 'Кроссовки Asics Gel-Kayano', price: 8990, description: 'Отличная амортизация для длительных тренировок.', characteristics: 'Гелевая вставка, вес 280г', image: 'https://avatars.mds.yandex.net/get-mpic/5177644/img_id2962625623189774271.jpeg/9hq',
          defaultReviews: [
              { author: 'Сергей', rating: 5, comment: 'Лучшие кроссовки для марафонов. Ноги не болят после 20 км.', date: '2025-02-18' },
              { author: 'Ольга', rating: 5, comment: 'Дорого, но качество того стоит. Стабилизация отличная.', date: '2025-01-30' }
          ]
        },
        { id: 3, category: 'Бег', name: 'Беговая форма Adidas', price: 3990, description: 'Комплект из футболки и шорт.', characteristics: 'Материал: полиэстер', image: 'https://ir.ozone.ru/s3/multimedia-l/6009538905.jpg',
          defaultReviews: [
              { author: 'Илья', rating: 4, comment: 'Ткань приятная, но шорты могли бы быть чуть длиннее.', date: '2025-02-05' },
              { author: 'Кристина', rating: 5, comment: 'Отлично отводит влагу, после тренировки чувствуешь себя сухим.', date: '2025-01-12' }
          ]
        },
        { id: 4, category: 'Бег', name: 'Кроссовки New Balance Fresh Foam', price: 6490, description: 'Мягкая амортизация для ежедневных пробежек.', characteristics: 'Пена Fresh Foam', image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/ccs/256944/NTUzMTM4XzIyNzQ3NjA2MA==/b0.jpeg',
          defaultReviews: [
              { author: 'Максим', rating: 5, comment: 'Очень мягкие, как подушки. Для неспешного бега идеально.', date: '2025-02-28' },
              { author: 'Татьяна', rating: 4, comment: 'Хорошие, но быстро пачкаются.', date: '2025-03-02' }
          ]
        },
        { id: 5, category: 'Бег', name: 'Беговые носки Nike', price: 690, description: 'Влагоотводящие, с компрессией.', characteristics: 'Состав: 80% нейлон, 20% спандекс', image: 'https://avatars.mds.yandex.net/i?id=d05e97caadedfdb4cdf011c24313ef49_l-4396877-images-thumbs&n=13',
          defaultReviews: [
              { author: 'Павел', rating: 5, comment: 'Носки отличные, не натирают, ноги не потеют.', date: '2025-01-18' },
              { author: 'Алина', rating: 5, comment: 'Беру только такие, служат долго.', date: '2025-02-14' }
          ]
        },
        { id: 6, category: 'Бег', name: 'Гидро-пояс для бега', price: 1290, description: 'Для бутылок и мелочей.', characteristics: 'Регулируемый, 2 кармана', image: 'https://manaraga.ru/upload/iblock/099/jqvncipjrbood2amuct4e45j96yqwwwe.jpg',
          defaultReviews: [
              { author: 'Алексей', rating: 4, comment: 'Удобный, не болтается, но карманы маловаты для больших телефонов.', date: '2025-02-20' },
              { author: 'Юлия', rating: 5, comment: 'Спасение в жару! Бутылка не мешает.', date: '2025-01-25' }
          ]
        },
        { id: 7, category: 'Бег', name: 'Спортивные часы Garmin', price: 18990, description: 'GPS, пульсометр, тренировки.', characteristics: 'Водонепроницаемые', image: 'https://avatars.mds.yandex.net/get-mpic/4080439/2a00000197b23999a75a8594dd4f60b759d9/orig',
          defaultReviews: [
              { author: 'Владимир', rating: 5, comment: 'Навороченные, много функций. Батареи хватает на неделю.', date: '2025-02-01' },
              { author: 'Екатерина', rating: 5, comment: 'Дорого, но очень точно измеряют пульс, GPS не врёт.', date: '2025-01-05' }
          ]
        },
        // Фитнес (9 товаров)
        { id: 8, category: 'Фитнес', name: 'Гантели 2x5 кг', price: 1990, description: 'Неопреновые гантели для домашних тренировок.', characteristics: 'Материал: чугун+резина', image: 'https://avatars.mds.yandex.net/get-mpic/11402506/2a0000018b16db056f1e20b668467ad22733/orig',
          defaultReviews: [
              { author: 'Наталья', rating: 5, comment: 'Хорошие гантели, нескользящие, приятные на ощупь.', date: '2025-02-12' },
              { author: 'Артём', rating: 4, comment: 'Резина немного пахнет первое время, но потом выветривается.', date: '2025-01-28' }
          ]
        },
        { id: 9, category: 'Фитнес', name: 'Коврик для йоги', price: 990, description: 'Противоскользящий коврик, толщина 6мм.', characteristics: 'Размер 180x60 см', image: 'https://ir.ozone.ru/s3/multimedia-6/6000398166.jpg',
          defaultReviews: [
              { author: 'Светлана', rating: 5, comment: 'Отличный коврик, не скользит, даже в горячей йоге.', date: '2025-02-08' },
              { author: 'Ирина', rating: 4, comment: 'Мягковат для балансировочных поз, но в целом хорошо.', date: '2025-01-17' }
          ]
        },
        { id: 10, category: 'Фитнес', name: 'Эспандер грудной', price: 550, description: 'Регулируемое сопротивление.', characteristics: '5 уровней нагрузки', image: 'https://cdn.vseinstrumenti.ru/images/goods/sport-i-turizm/tovary-dlya-sporta/1567396/2400x1600/52708994.jpg',
          defaultReviews: [
              { author: 'Константин', rating: 5, comment: 'Компактный, удобно брать в поездки, нагрузка хорошо регулируется.', date: '2025-02-22' },
              { author: 'Дарья', rating: 4, comment: 'Резинки туговаты для новичков, но привыкнуть можно.', date: '2025-03-03' }
          ]
        },
        { id: 11, category: 'Фитнес', name: 'Скакалка Speed', price: 390, description: 'Быстрая, с подшипниками.', characteristics: 'Длина регулируемая', image: 'https://static.onlinetrade.ru/img/items/b/skakalka_skorostnaya_prctz_speed_jump_rope_pro_speed_300_sm._2614503_1.jpg',
          defaultReviews: [
              { author: 'Михаил', rating: 5, comment: 'Крутится отлично, подшипники классные. Трос не путается.', date: '2025-01-20' },
              { author: 'Евгения', rating: 5, comment: 'Лучшая скакалка за эти деньги!', date: '2025-02-15' }
          ]
        },
        { id: 12, category: 'Фитнес', name: 'Фитбол 65 см', price: 1290, description: 'С анти-взрыв системой.', characteristics: 'Насос в комплекте', image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/-54/486/288/526/99/100049936977b1.jpg',
          defaultReviews: [
              { author: 'Оксана', rating: 5, comment: 'Хороший мяч, устойчивый. Насосом надули быстро.', date: '2025-02-25' },
              { author: 'Виктор', rating: 4, comment: 'Чехол немного скользкий, но для упражнений норм.', date: '2025-01-11' }
          ]
        },
        { id: 13, category: 'Фитнес', name: 'Гантели 2x10 кг', price: 2990, description: 'Обрезиненные, шестигранные.', characteristics: 'Чугун', image: 'https://cdn.vseinstrumenti.ru/images/goods/sport-i-turizm/tovary-dlya-sporta/17139617/2400x1600/184385975.jpg',
          defaultReviews: [
              { author: 'Андрей', rating: 5, comment: 'Качественные, не катаются, резина не воняет.', date: '2025-02-03' },
              { author: 'Галина', rating: 5, comment: 'Удобно держать, покрытие приятное.', date: '2025-01-29' }
          ]
        },
        { id: 14, category: 'Фитнес', name: 'Пояс для тяжелой атлетики', price: 1990, description: 'Кожаный, ширина 10 см.', characteristics: 'Размер S-XL', image: 'https://cdn1.ozone.ru/s3/multimedia-7/6150037531.jpg',
          defaultReviews: [
              { author: 'Станислав', rating: 5, comment: 'Хороший пояс, жесткий, спину держит отлично.', date: '2025-02-17' },
              { author: 'Роман', rating: 4, comment: 'Немного жестковат, надо разносить.', date: '2025-01-08' }
          ]
        },
        { id: 15, category: 'Фитнес', name: 'Петли TRX', price: 3490, description: 'Для тренировок с весом тела.', характеристики: 'Регулируемые, крепление в дверь', image: 'https://sport-marafon.ru/upload/resize_cache/files/iblock/elements/b1447fb3-544f-11e8-80c9-901b0e95a2a8/f8a16100-0231-11eb-80cc-901b0e95a2a8/570_550_1/f8a16100023111eb80cc901b0e95a2a8_afdd25a10fbb11eb80cc901b0e95a2a8.jpg',
          defaultReviews: [
              { author: 'Денис', rating: 5, comment: 'Крепления надёжные, регулировка удобная. Много упражнений.', date: '2025-02-09' },
              { author: 'Марина', rating: 5, comment: 'Отличный инвентарь для дома, занимаюсь всей семьёй.', date: '2025-01-19' }
          ]
        },
        { id: 16, category: 'Фитнес', name: 'Массажный ролик (МФР)', price: 890, description: 'Для расслабления мышц.', характеристики: 'С жесткими шипами', image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/-73/347/044/512/721/21/100044422911b1.jpeg',
          defaultReviews: [
              { author: 'Алиса', rating: 4, comment: 'Шипы жестковаты для новичков, но эффект хороший.', date: '2025-02-27' },
              { author: 'Григорий', rating: 5, comment: 'Пробивает мышцы на ура, помогает после тренировки.', date: '2025-03-04' }
          ]
        },
        // Командные виды спорта (8 товаров)
        { id: 17, category: 'Командные виды спорта', name: 'Мяч футбольный Size 5', price: 1490, description: 'Профессиональный мяч для игры на газоне.', characteristics: 'Камера из бутила', image: 'https://ir.ozone.ru/s3/multimedia-g/6640921564.jpg',
          defaultReviews: [
              { author: 'Николай', rating: 5, comment: 'Мяч отличный, круглый, хорошо держит давление.', date: '2025-01-23' },
              { author: 'Денис', rating: 4, comment: 'Немного тяжёлый для дождя, но в целом хорош.', date: '2025-02-06' }
          ]
        },
        { id: 18, category: 'Командные виды спорта', name: 'Щитки футбольные', price: 890, description: 'Защита голени с фиксатором.', characteristics: 'Размер M', image: 'https://ir.ozone.ru/s3/multimedia-z/6638657471.jpg',
          defaultReviews: [
              { author: 'Александр', rating: 5, comment: 'Лёгкие, удобно сидят, не спадают.', date: '2025-02-19' },
              { author: 'Павел', rating: 5, comment: 'Хорошая защита, удары смягчает.', date: '2025-01-14' }
          ]
        },
        { id: 19, category: 'Командные виды спорта', name: 'Форма баскетбольная', price: 2990, description: 'Майка и шорты, дышащая ткань.', characteristics: 'Сетка', image: 'https://img-edg.joomcdn.net/06bddac189678a7a41d42e830e42b1ac20126021_original.jpeg',
          defaultReviews: [
              { author: 'Кирилл', rating: 4, comment: 'Ткань приятная, но размерная сетка маломерит.', date: '2025-02-24' },
              { author: 'Игорь', rating: 5, comment: 'В форме не жарко, сохнет быстро.', date: '2025-01-31' }
          ]
        },
        { id: 20, category: 'Командные виды спорта', name: 'Мяч баскетбольный Size 7', price: 1990, description: 'Официальный размер, резина.', characteristics: 'Хваткий', image: 'https://img.joomcdn.net/7d6290e8040c4b15d89a703fa4d140b7f4aed697_original.jpeg',
          defaultReviews: [
              { author: 'Антон', rating: 5, comment: 'Хороший мяч, отскакивает отлично, покрытие цепкое.', date: '2025-03-02' },
              { author: 'Виктория', rating: 4, comment: 'Немного жёсткий для зала, но привыкнуть можно.', date: '2025-02-11' }
          ]
        },
        { id: 21, category: 'Командные виды спорта', name: 'Волейбольный мяч Mikasa', price: 2490, description: 'Для зала и пляжа.', characteristics: 'Мягкий удар', image: 'https://avatars.mds.yandex.net/i?id=6c57c1a2c9eaa05cbbdaa2d5a8076fef_l-3618094-images-thumbs&n=13',
          defaultReviews: [
              { author: 'Сергей', rating: 5, comment: 'Легендарный мяч, мягко ложится в руки.', date: '2025-01-26' },
              { author: 'Олеся', rating: 5, comment: 'Идеален для игры на песке и в зале.', date: '2025-02-07' }
          ]
        },
        { id: 22, category: 'Командные виды спорта', name: 'Наколенники волейбольные', price: 990, description: 'Пена высокой плотности.', characteristics: 'Пара', image: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-82/555/236/762/721/49/600007375564b0.jpeg',
          defaultReviews: [
              { author: 'Елена', rating: 5, comment: 'Мягкие, не сползают, колени защищены.', date: '2025-02-16' },
              { author: 'Дмитрий', rating: 4, comment: 'Немного великоваты, но фиксация хорошая.', date: '2025-01-09' }
          ]
        },
        { id: 23, category: 'Командные виды спорта', name: 'Гетры футбольные', price: 390, description: 'Длинные, с иконкой.', characteristics: 'Хлопок/полиэстер', image: 'https://cdn1.ozone.ru/s3/multimedia-p/6073654261.jpg',
          defaultReviews: [
              { author: 'Артур', rating: 5, comment: 'Тянутся хорошо, не сбиваются, цвет яркий.', date: '2025-02-21' },
              { author: 'Семён', rating: 4, comment: 'После стирки немного сели, но в целом норм.', date: '2025-01-03' }
          ]
        },
        { id: 24, category: 'Командные виды спорта', name: 'Капа защитная', price: 490, description: 'Термопластик, для бокса/единоборств.', characteristics: 'Универсальная', image: 'https://avatars.mds.yandex.net/get-mpic/11393104/2a00000199cdc921b4860e010bed61218ccd/orig',
          defaultReviews: [
              { author: 'Вадим', rating: 5, comment: 'Легко подогнать под себя, во рту не мешает.', date: '2025-03-01' },
              { author: 'Максим', rating: 4, comment: 'Держится хорошо, но немного толстовата.', date: '2025-02-13' }
          ]
        },
        // Туризм (7 товаров)
        { id: 25, category: 'Туризм', name: 'Рюкзак 60л', price: 4490, description: 'Непромокаемый рюкзак с анатомической спинкой.', characteristics: 'Материал: полиэстер', image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/-16/360/026/251/117/142/600014149290b1.jpeg',
          defaultReviews: [
              { author: 'Иван', rating: 5, comment: 'Очень вместительный, спина не потеет, лямки удобные.', date: '2025-01-27' },
              { author: 'Полина', rating: 5, comment: 'Ходили в поход на неделю, всё влезло, не промок.', date: '2025-02-04' }
          ]
        },
        { id: 26, category: 'Туризм', name: 'Палатка 2-местная', price: 5990, description: 'Легкая палатка для походов.', characteristics: 'Вес 2.5кг', image: 'https://ir.ozone.ru/s3/multimedia-l/6621635829.jpg',
          defaultReviews: [
              { author: 'Михаил', rating: 5, comment: 'Ставится быстро, внутри просторно, от дождя спасает.', date: '2025-02-26' },
              { author: 'Надежда', rating: 4, comment: 'Ветер продувает немного, но в целом хорошо.', date: '2025-01-16' }
          ]
        },
        { id: 27, category: 'Туризм', name: 'Термос 1л', price: 1290, description: 'Нержавеющая сталь, сохраняет тепло 12ч.', characteristics: 'Объем 1л', image: 'https://avatars.mds.yandex.net/i?id=97dec2eb33bca47de3b4b233ae669db0_l-5353173-images-thumbs&n=13',
          defaultReviews: [
              { author: 'Анна', rating: 5, comment: 'Чай горячий спустя 12 часов, очень довольна.', date: '2025-02-23' },
              { author: 'Сергей', rating: 5, comment: 'Крышка-кружка удобная, ничего не протекает.', date: '2025-01-24' }
          ]
        },
        { id: 28, category: 'Туризм', name: 'Спальник Primaloft', price: 3990, description: 'Температура комфорта 0°C.', characteristics: 'Вес 1.2кг', image: 'https://cdn1.ozone.ru/multimedia/1022097152.jpg',
          defaultReviews: [
              { author: 'Виталий', rating: 5, comment: 'Тёплый, компактный, в рюкзаке мало места занимает.', date: '2025-02-02' },
              { author: 'Александра', rating: 4, comment: 'Молния немного туговата, но спать комфортно.', date: '2025-01-07' }
          ]
        },
        { id: 29, category: 'Туризм', name: 'Каремат', price: 890, description: 'Туристический коврик.', characteristics: 'Пена, 180x50x1 см', image: 'https://avatars.mds.yandex.net/get-mpic/1363210/img_id2393867868602902896.jpeg/orig',
          defaultReviews: [
              { author: 'Олег', rating: 4, comment: 'Дешёво и сердито, но можно было бы и потолще.', date: '2025-02-28' },
              { author: 'Тамара', rating: 5, comment: 'Лёгкий, не промокает, от земли изолирует.', date: '2025-01-13' }
          ]
        },
        { id: 30, category: 'Туризм', name: 'Компактная горелка', price: 1490, description: 'Работает на газовых баллонах.', characteristics: 'Мощность 3000 Вт', image: 'https://ir.ozone.ru/s3/multimedia-1-n/8725799543.jpg',
          defaultReviews: [
              { author: 'Андрей', rating: 5, comment: 'Кипятит быстро, устойчивая, мало весит.', date: '2025-03-05' },
              { author: 'Жанна', rating: 5, comment: 'Очень удобна в походах, ветер не задувает пламя.', date: '2025-02-09' }
          ]
        },
        { id: 31, category: 'Туризм', name: 'Фонарь налобный', price: 990, description: 'LED, 200 люмен.', characteristics: 'Водозащита IPX4', image: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/688/732/852/322/195/0/100049941800b0.jpg',
          defaultReviews: [
              { author: 'Юрий', rating: 5, comment: 'Светит ярко, батареек хватает надолго, регулировка угла удобная.', date: '2025-02-12' },
              { author: 'Людмила', rating: 4, comment: 'Немного тяжеловат для налобного, но в целом хорошо.', date: '2025-01-21' }
          ]
        }
    ];
}

function loadUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    const email = localStorage.getItem('currentUserEmail');
    if (!email) return null;
    const users = loadUsers();
    return users.find(u => u.email === email) || null;
}

function setCurrentUser(email) {
    if (email) {
        localStorage.setItem('currentUserEmail', email);
    } else {
        localStorage.removeItem('currentUserEmail');
    }
    currentUser = getCurrentUser();
    updateCartCount();
    if (document.getElementById('account').classList.contains('active')) {
        renderAccountSection();
    }
}

function register(name, email, password) {
    let users = loadUsers();
    if (users.find(u => u.email === email)) {
        showNotification('Пользователь с таким email уже существует', false);
        return false;
    }
    const newUser = { name, email, password, cart: [] };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(email);
    showNotification('Регистрация успешна!', true);
    closeAuthModal();
    return true;
}

function login(email, password) {
    const users = loadUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        setCurrentUser(email);
        showNotification('Вход выполнен', true);
        closeAuthModal();
        return true;
    } else {
        showNotification('Неверный email или пароль', false);
        return false;
    }
}

function logout() {
    setCurrentUser(null);
    showNotification('Вы вышли из аккаунта', true);
    showSection('home');
}

function getCart() {
    if (!currentUser) return [];
    return currentUser.cart || [];
}

function saveCart(cart) {
    if (!currentUser) return;
    let users = loadUsers();
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex].cart = cart;
        saveUsers(users);
        currentUser.cart = cart;
        updateCartCount();
    }
}

function addToCart(productId) {
    if (!currentUser) {
        showNotification('Необходимо войти в аккаунт', false);
        openAuthModal();
        return;
    }
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart(cart);
    showNotification('Товар добавлен в корзину', true);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
}

function updateCartCount() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = total;
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const cart = getCart();
    if (cart.length === 0) {
        container.innerHTML = '<p>Корзина пуста</p>';
        document.getElementById('cartTotal').textContent = '';
        return;
    }
    let html = '';
    let totalSum = 0;
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            const subtotal = product.price * item.quantity;
            totalSum += subtotal;
            html += `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h3>${product.name}</h3>
                        <p>Цена: ${product.price} ₽</p>
                        <p>Количество: ${item.quantity}</p>
                        <p>Сумма: ${subtotal} ₽</p>
                    </div>
                    <button class="btn-small" onclick="removeFromCart(${product.id})">Удалить</button>
                </div>
            `;
        }
    });
    container.innerHTML = html;
    document.getElementById('cartTotal').textContent = `Итого: ${totalSum} ₽`;
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    if (sectionId === 'catalog') {
        renderCatalog();
    } else if (sectionId === 'cart') {
        renderCart();
    } else if (sectionId === 'account') {
        renderAccountSection();
    } else if (sectionId === 'home') {
        renderRandomProducts();
    }
    document.getElementById('menu-toggle').checked = false;
}

function handleAccountClick() {
    if (currentUser) {
        showSection('account');
    } else {
        openAuthModal();
    }
}

function renderRandomProducts(count = 6) {
    const container = document.getElementById('random-products');
    if (!container) return;
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    let html = '';
    selected.forEach(p => {
        html += `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}" class="product-image">
                <div class="product-info">
                    <div class="product-title">${p.name}</div>
                    <div>${p.description.substring(0, 40)}...</div>
                    <div class="product-price">${p.price} ₽</div>
                    <button class="btn-small" onclick="addToCart(${p.id})">В корзину</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderCatalog(category = null, searchTerm = '') {
	renderCategoryTabs(category);
    const container = document.getElementById('productList');
    let filtered = products;
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
    }
    if (filtered.length === 0) {
        container.innerHTML = '<p>Товаров не найдено</p>';
        return;
    }
    let html = '';
    filtered.forEach(p => {
        html += `
    <div class="product-card" onclick="openProductModal(${p.id})">
        <img src="${p.image}" alt="${p.name}" class="product-image">
        <div class="product-info">
            <div class="product-title">${p.name}</div>
            <div>${p.description.substring(0, 40)}...</div>
            <div><small>${p.characteristics}</small></div>
            <div class="product-price">${p.price} ₽</div>
            <button class="btn-small" onclick="event.stopPropagation(); addToCart(${p.id})">В корзину</button>
        </div>
    </div>
`;
    });
    container.innerHTML = html;
}

function globalSearch() {
    const term = document.getElementById('globalSearchInput').value.trim();
    if (term) {
        showSection('catalog');
        renderCategoryTabs(null);
        renderCatalog(null, term);
    }
}

function renderAccountSection() {
    const infoDiv = document.getElementById('accountInfo');
    if (currentUser) {
        infoDiv.style.display = 'block';
        document.getElementById('userName').textContent = currentUser.name;
    } else {
        infoDiv.style.display = 'none';
    }
}

function openAuthModal() {
    document.getElementById('authModal').style.display = 'block';
    showLoginForm();
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function showLoginForm() {
    const body = document.getElementById('authModalBody');
    body.innerHTML = `
        <h2 style="margin-bottom:20px;">Вход</h2>
        <form id="modalLoginForm">
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="modal-login-email" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" id="modal-login-password" required>
            </div>
            <button type="submit" class="btn" style="width:100%;">Войти</button>
        </form>
        <p style="text-align:center; margin-top:15px;">
            Нет аккаунта? <a href="#" onclick="showRegisterForm(); return false;">Зарегистрируйся</a>
        </p>
    `;
    document.getElementById('modalLoginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('modal-login-email').value;
        const pass = document.getElementById('modal-login-password').value;
        login(email, pass);
    });
}

function showRegisterForm() {
    const body = document.getElementById('authModalBody');
    body.innerHTML = `
        <h2 style="margin-bottom:20px;">Регистрация</h2>
        <form id="modalRegisterForm">
            <div class="form-group">
                <label>Имя</label>
                <input type="text" id="modal-reg-name" required>
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="modal-reg-email" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" id="modal-reg-password" required>
            </div>
            <button type="submit" class="btn" style="width:100%;">Зарегистрироваться</button>
        </form>
        <p style="text-align:center; margin-top:15px;">
            Уже есть аккаунт? <a href="#" onclick="showLoginForm(); return false;">Войдите</a>
        </p>
    `;
    document.getElementById('modalRegisterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('modal-reg-name').value;
        const email = document.getElementById('modal-reg-email').value;
        const pass = document.getElementById('modal-reg-password').value;
        register(name, email, pass);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentUser) {
        showNotification('Необходимо войти в аккаунт', false);
        openAuthModal();
        return;
    }
    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Корзина пуста. Добавьте товары перед оформлением.', false);
        return;
    }
    saveCart([]);
    showNotification('Заказ оформлен! Скоро с вами свяжутся.', true);
    showSection('home');
});
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Сообщение отправлено (демо-режим)', true);
            contactForm.reset();
        });
    }

    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            this.nextElementSibling.classList.toggle('show');
        });
    });
});

function showMapModal() {
    document.getElementById('mapModal').style.display = 'block';
    if (typeof ymaps !== 'undefined') {
        ymaps.ready(initMap);
    }
}

function closeMapModal() {
    document.getElementById('mapModal').style.display = 'none';
}

document.getElementById('mapModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeMapModal();
    }
});

function initMap() {
    const myMap = new ymaps.Map('map', {
        center: [54.629, 39.742], 
        zoom: 16
    });
    const myPlacemark = new ymaps.Placemark([54.629, 39.742], {
        hintContent: 'СпортМаг',
        balloonContent: 'г. Рязань, Соборная площадь, 1'
    });
    myMap.geoObjects.add(myPlacemark);
}

function acceptCookie() {
    localStorage.setItem('cookiePermission', 'true');
    document.getElementById('cookieBanner').style.display = 'none';
}

function denyCookie() {
    localStorage.setItem('cookiePermission', 'false');
    document.getElementById('cookieBanner').style.display = 'none';
}

function showNotification(message, isSuccess = true) {
    const notification = document.createElement('div');
    notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function renderCategoryTabs(selectedCategory = null) {
    const container = document.getElementById('categoryTabs');
    container.className = 'category-tabs';
    let html = `<button class="category-tab ${!selectedCategory ? 'active' : ''}" onclick="renderCatalog()">Все</button>`;
    categories.forEach(cat => {
        html += `<button class="category-tab ${selectedCategory === cat ? 'active' : ''}" onclick="renderCatalog('${cat}')">${cat}</button>`;
    });
    container.innerHTML = html;
}

window.addEventListener('load', () => {
    initData();
    renderCategoryTabs();
    currentUser = getCurrentUser();
    updateCartCount();
    renderRandomProducts();
    showSection('home');

    if (localStorage.getItem('cookiePermission') === null) {
        document.getElementById('cookieBanner').style.display = 'block';
    }
});

function getProductReviews(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return [];
    const defaultReviews = product.defaultReviews || [];
    const saved = localStorage.getItem(`reviews_${productId}`);
    const userReviews = saved ? JSON.parse(saved) : [];
    const allReviews = [...defaultReviews, ...userReviews];
    allReviews.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return allReviews;
}

function saveUserReview(productId, review) {
    const saved = localStorage.getItem(`reviews_${productId}`);
    const userReviews = saved ? JSON.parse(saved) : [];
    userReviews.push(review);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(userReviews));
}

function getAverageRating(productId) {
    const reviews = getProductReviews(productId);
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function openProductModal(productId) {
    currentProductId = productId;
    renderProductModal(productId);
    document.getElementById('productModal').style.display = 'block';
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    currentProductId = null;
}

function renderProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const avgRating = getAverageRating(productId);
    const reviews = getProductReviews(productId);
    
    let reviewsHtml = '';
    reviews.forEach(r => {
        reviewsHtml += `
            <div class="review">
                <div class="review-header">
                    <span class="review-author">${r.author}</span>
                    <span class="review-rating">${renderStars(r.rating)}</span>
                    <span class="review-date">${r.date || 'недавно'}</span>
                </div>
                <div class="review-comment">${r.comment}</div>
            </div>
        `;
    });

    const modalBody = document.getElementById('productModalBody');
    modalBody.innerHTML = `
        <div style="display: flex; gap: 30px; flex-wrap: wrap;">
            <img src="${product.image}" alt="${product.name}" style="width: 300px; height: 300px; object-fit: cover; border-radius: var(--radius);">
            <div style="flex:1;">
                <h2>${product.name}</h2>
                <p><strong>Цена:</strong> ${product.price} ₽</p>
                <p><strong>Описание:</strong> ${product.description}</p>
                <p><strong>Характеристики:</strong> ${product.characteristics}</p>
                <div class="average-rating">
                    <span class="stars">${renderStars(avgRating)}</span>
                    <span class="rating-value">${avgRating} / 5</span>
                </div>
                <button class="btn-small" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
        <h3 style="margin-top: 30px;">Отзывы</h3>
        <div id="reviewsList" style="max-height: 300px; overflow-y: auto;">
            ${reviewsHtml || '<p>Пока нет отзывов. Будьте первым!</p>'}
        </div>
        <h4>Добавить отзыв</h4>
        <form id="reviewForm">
            <div class="form-group">
                <label>Ваше имя</label>
                <input type="text" id="review-author" required>
            </div>
            <div class="form-group">
                <label>Оценка (1-5)</label>
                <select id="review-rating" required>
                    <option value="5">5 - Отлично</option>
                    <option value="4">4 - Хорошо</option>
                    <option value="3">3 - Средне</option>
                    <option value="2">2 - Плохо</option>
                    <option value="1">1 - Ужасно</option>
                </select>
            </div>
            <div class="form-group">
                <label>Комментарий</label>
                <textarea id="review-comment" rows="3" required></textarea>
            </div>
            <button type="submit" class="btn-small">Отправить</button>
        </form>
    `;

    document.getElementById('reviewForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const author = document.getElementById('review-author').value.trim();
        const rating = parseInt(document.getElementById('review-rating').value);
        const comment = document.getElementById('review-comment').value.trim();
        if (!author || !comment) {
            showNotification('Заполните все поля', false);
            return;
        }
        const review = {
            author,
            rating,
            comment,
            date: new Date().toISOString().split('T')[0] 
        };
        saveUserReview(productId, review);
        showNotification('Отзыв добавлен!', true);
        renderProductModal(productId); 
    });
}

document.getElementById('productModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeProductModal();
    }
});