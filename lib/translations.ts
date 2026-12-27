// lib/translations.ts

export const translations = {
  ja: {
    nav: {
      home: "ホーム",
      products: "商品",
      blog: "ブログ",
      contact: "お問い合わせ",
    },
    common: {
      addToCart: "カートに追加",
      viewCart: "カートを見る",
      checkout: "チェックアウト",
      continueShopping: "ショッピングを続ける",
      loading: "読み込み中...",
      search: "検索",
      sort: "並び替え",
      filter: "フィルター",
      clear: "クリア",
      save: "保存",
      cancel: "キャンセル",
      quantity: "数量",
      price: "価格",
      total: "合計",
      subtotal: "小計",
      shipping: "送料",
      tax: "税金",
      free: "無料",
      outOfStock: "在庫切れ",
      inStock: "在庫あり",
      waitingForStock: "入荷待ち",
      close: "閉じる",
      readMore: "もっと見る",
    },
    cart: {
      title: "ショッピングカート",
      empty: "カートが空です",
      emptyMessage: "商品を追加してください",
      itemAdded: "がカートに追加されました",
      clearCart: "カートをクリア",
      shippingAtCheckout: "決済画面で計算",
      totalExcludingShipping: "合計（送料別）",
    },
    checkout: {
      title: "チェックアウト",
      contactInfo: "連絡先情報",
      shippingAddress: "配送先住所",
      paymentInfo: "支払い情報",
      orderSummary: "注文概要",
      completeOrder: "注文を完了",
      deliveryMethod: "配送方法",
      homeDelivery: "宅配便",
      pickupInPerson: "対面受け取り",
      deliveryFee: "配送料：￥550",
      pickupFree: "対面受け取り：無料",
      selectCountry: "配送先国を選択",
      pickupWarningTitle: "対面受け取りについて",
      pickupWarningMessage:
        "対面受け取りはイベント開催時のみご利用いただけます。\n\n通常のご注文では配送をお選びください。",
      backToDelivery: "配送に戻る",
      confirmPickup: "対面受け取りを選択",
      shippingFee: "送料",
      freeShippingDomestic: "10,000円以上で送料無料",
      freeShippingInternational: "30,000円以上で送料無料",
    },
    product: {
      quickView: "クイックビュー",
      description: "商品説明",
      ingredients: "成分",
      howToUse: "使用方法",
      selectSize: "サイズを選択",
      addedToCart: "カートに追加されました",
      breadcrumb: "パンくずリスト",
      backToCatalog: "商品一覧に戻る",
    },
    notFound: {
      title: "ページが見つかりませんでした",
      // 「|」は改行してよい位置（components/PhraseText.tsx）
      message:
        "お探しのページは、|移動または削除された|可能性があります。|URLに誤りがないか|ご確認ください。",
      home: "トップページへ",
      catalog: "商品一覧を見る",
      blog: "ブログを読む",
    },
    catalog: {
      title: "商品一覧",
      description:
        "富士山の麓で育った檜から生まれた、自然の香りシリーズ。日常に癒しと安らぎをもたらす、天然由来の香りアイテムをお届けします。",
      showing: "件の商品を表示中",
      of: "件中",
      in: "カテゴリー：",
    },
    categories: {
      all: "すべて",
      fragrances: "フレグランス",
      fragrancePapers: "フレグランスペーパー",
      candles: "キャンドル",
    },
    hero: {
      title: "MT. FUJI FRAGRANCE",
      // 見出しの「|」は改行してよい位置（components/PhraseText.tsx）
      subtitle: "富士山|ひのき|フレグランス",
      description:
        "日本の美しい檜の森から生まれた、心を癒す天然フレグランス。千年の時を越えて受け継がれてきた檜の香りが、あなたの日常に深いリラクゼーションと自然の恵みをもたらします。",
      cta: "檜コレクションを見る",
      imageAlt: "檜の森の美しい風景",
    },
    orderConfirmation: {
      title: "注文確認",
      thankYou: "ご注文ありがとうございます！",
      orderNumber: "注文番号",
      orderSummary: "注文概要",
      deliveryInfo: "配送情報",
      pickupInfo: "受け取り情報",
    },
    contact: {
      heroTitle: "Contact",
      heroSubtitle: "ご意見・ご質問をお待ちしております",
      getInTouch: "お問い合わせ",
      intro:
        "製品に関するご質問やご相談はございますか？\n以下のいずれの方法からでもお気軽にご連絡ください。",
      ourStore: "店舗",
      callUs: "お電話",
      emailUs: "メール",
      followUs: "SNS",
      sendMessage: "メッセージを送る",
      fields: {
        fullName: "お名前 *",
        email: "メールアドレス *",
        subject: "件名 *",
        message: "本文 *",
      },
      placeholders: {
        fullName: "お名前を入力してください",
        email: "メールアドレスを入力してください",
        subject: "お問い合わせの内容",
        message: "メッセージを入力してください",
      },
      submit: "送信",
      turnstileUnavailable:
        "送信前の確認を読み込めませんでした。ページを再読み込みするか、メール（hello@yawnnap.com）でお問い合わせください。",
      phoneHours: "平日 9:00–18:00（日本時間）",
      charactersSuffix: "文字",
      addressMultiline: "静岡県富士市松本 42-31\n日本",
      aria: {
        openInstagram: "Instagramを開く",
        openX: "X（旧Twitter）を開く",
      },
      alerts: {
        submittedTitle: "ありがとうございます",
        submittedBody: "折り返しご連絡いたします。",
      },
    },
    brandStory: {
      tagline: "HINOKI ESSENCE - 富士の麓から届く、自然の香り",
      mainTitle: "香りがあなたを|つれてゆく",
      mainTitleLine2: "ポケットサイズの|森林浴",
      intro:
        "富士山の麓で育ったひのきから生まれた、自然の香りを持ち歩けるアイテムシリーズです。ひのきの蒸留水と天然アロマが染み出した「ひのきウォーター」と、その香りを楽しむための「フレグランスペーパー」を組み合わせ、日常のさまざまなシーンで自然のやさしい香りをお届けします。",
      description:
        "100％天然の抽出水に、国産ひのきアロマ成分が溶け出しています。ミネラル豊富で、空間・肌・髪など多用途に活躍します。天然のひのき成分が、心を穏やかにしながら空間を清浄に整えます。",
      imageAlt: "富士山の麓の檜の森",
      readMore: "もっと見る",
      showLess: "閉じる",
      effectsButton: "檜の効果について",
      ourCommitment: {
        title: "私たちのこだわり",
        fragrancePaper: {
          title: "フレグランスペーパーについて",
          description:
            "木材パルプを主原料としたバイオマス不織布に、純国産のヒノキアロマを染み込ませています。使用しているセルロースやバイオマスプラスチック(PLA)は生分解性を持ち、一定条件のもとで分解され自然に還る、環境にやさしい素材です。",
        },
        hinokiWater: {
          title: "ひのきウォーターについて",
          description:
            "富士山の麓で育つひのきを低温乾燥させる際の蒸気から抽出した、天然100％のひのき抽出水。微量のアロマ成分が溶け出していて、清涼感と深い森林香を実現しています。",
        },
        stats: {
          natural: {
            value: "100%",
            label: "天然成分",
          },
          origin: {
            value: "富士山麓",
            label: "産地直送",
          },
        },
      },
      features: {
        domestic: {
          title: "100% 国産檜",
          description: "富士山麓産の厳選された檜のみ使用",
        },
        eco: {
          title: "環境配慮",
          description: "生分解性素材で自然に還る設計",
        },
      },
    },
    hinokiEffects: {
      modal: {
        title: "檜の効果と特徴",
        subtitle: "富士山の麓で育った檜がもたらす自然の恵み",
      },
      effectsTitle: "檜の主な効果",
      effects: [
        {
          name: "リラックス・リフレッシュ",
          description:
            "心と脳に働きかけ、心を落ち着ける鎮静作用と、気持ちを前向きにする強壮作用があります",
        },
        {
          name: "抗菌・消臭",
          description: "抗菌性・消臭性に優れ、空間を清潔に保ちます",
        },
        {
          name: "防虫・清浄",
          description: "天然の防虫効果で、安全に空間を守ります",
        },
        {
          name: "代謝促進",
          description: "潤いを与え、細胞を引き締め、代謝を促し活性力を高めます",
        },
      ],
      usageScenesTitle: "使用シーン",
      usageScenes: [
        "バッグに入れて持ち歩く",
        "キャンドルとともに灯りと香りを楽しむ",
        "マスクにひと吹きしてリフレッシュ",
        "モビールとして吊るし、香りとインテリアを同時に楽しむ",
        "お部屋や車内のリフレッシュミストとして",
        "寝具や衣類に軽くスプレー",
      ],
      promise: {
        title: "私たちのこだわり",
        description:
          "富士山の麓で育ったひのきを低温乾燥する際に発生する蒸気から抽出した、100％天然の抽出水を使用。ミネラルを豊富に含み、天然100％の国産ひのきアロマオイルをブレンドしています。",
        features: {
          natural: "100% 天然成分",
          domestic: "国産檜使用",
          eco: "環境にやさしい",
        },
      },
      notice:
        "※原料が天然の材木のため、採取時期や天候、木の状態によって、香りが微妙に異なる場合があります。（使用期限は、約1年）",
    },
    testimonials: {
      title: "お客様の声",
      subtitle: "檜の香りで癒しを感じているお客様からの実際のご感想",
      honorific: "様",
      location: "在住",
      prevButton: "前のお客様の声",
      nextButton: "次のお客様の声",
      dotButton: "番目のお客様の声を表示",
      trustBadge: "100% 天然成分 | 国産檜使用",
      imageAlt: "様の写真",
      items: [
        {
          name: "Joel Kim",
          location: "オーストラリア",
          rating: 5,
          text: "ずっと富士山に行ってみたいと思っていましたが、まだ訪れたことがありません。このフレッシュな檜の香りをかいだ瞬間、まるで富士山のふもとに立っているような気持ちになりました。日本らしさがぎゅっと詰まった香りを、自宅で楽しめるなんて本当に贅沢。“日本の山の香り” を初めて体験できて、とても嬉しいです。",
        },
        {
          name: "佐藤 恵子",
          location: "アメリカ",
          rating: 4,
          text: "香りが好きなので、富士山の檜ときいて、試してみたいと思いました。香りをかいで、日本に行ってみたくなりました。リフレッシュする香りですね。",
        },
        {
          name: "山田 真理子",
          location: "京都",
          rating: 5,
          text: "檜の香りは本当に心が落ち着きます。仕事で疲れた夜に灯すと、まるで温泉旅館にいるような癒しを感じられます。",
        },
      ],
    },
  },
  en: {
    nav: {
      home: "Home",
      products: "Products",
      blog: "Blog",
      contact: "Contact",
    },
    common: {
      addToCart: "Add to Cart",
      viewCart: "View Cart",
      checkout: "Checkout",
      continueShopping: "Continue Shopping",
      loading: "Loading...",
      search: "Search",
      sort: "Sort",
      filter: "Filter",
      clear: "Clear",
      save: "Save",
      cancel: "Cancel",
      quantity: "Quantity",
      price: "Price",
      total: "Total",
      subtotal: "Subtotal",
      shipping: "Shipping",
      tax: "Tax",
      free: "Free",
      outOfStock: "Out of Stock",
      inStock: "In Stock",
      waitingForStock: "Awaiting Stock",
      close: "Close",
      readMore: "Read More",
    },
    cart: {
      title: "Shopping Cart",
      empty: "Your cart is empty",
      emptyMessage: "Add some products to get started",
      itemAdded: "added to cart",
      clearCart: "Clear Cart",
      shippingAtCheckout: "Calculated at checkout",
      totalExcludingShipping: "Total (excluding shipping)",
    },
    checkout: {
      title: "Checkout",
      contactInfo: "Contact Information",
      shippingAddress: "Shipping Address",
      paymentInfo: "Payment Information",
      orderSummary: "Order Summary",
      completeOrder: "Complete Order",
      deliveryMethod: "Delivery Method",
      homeDelivery: "Home Delivery",
      pickupInPerson: "Pickup in Person",
      pickupFree: "Pickup in Person: Free",

      selectCountry: "Select Country",
      pickupWarningTitle: "About In-Person Pickup",
      pickupWarningMessage:
        "In-person pickup is only available during events.\n\nFor regular orders, please choose delivery.",
      backToDelivery: "Back to Delivery",
      confirmPickup: "Confirm Pickup",
      shippingFee: "Shipping Fee",
      freeShippingDomestic: "Free shipping over ¥10,000",
      freeShippingInternational: "Free shipping over A$300",
    },
    product: {
      quickView: "Quick View",
      description: "Description",
      ingredients: "Ingredients",
      howToUse: "How to Use",
      selectSize: "Select Size",
      addedToCart: "Added to cart",
      breadcrumb: "Breadcrumb",
      backToCatalog: "Back to all products",
    },
    notFound: {
      title: "Page not found",
      message:
        "The page you are looking for may have been moved or deleted. Please check the URL.",
      home: "Back to Home",
      catalog: "View Products",
      blog: "Read the Blog",
    },
    catalog: {
      title: "Product Catalog",
      description:
        "Discover our natural fragrance collection born from hinoki cypress grown at the foot of Mount Fuji, bringing healing and tranquility to your daily life.",
      showing: "Showing",
      of: "of",
      in: "in",
    },
    categories: {
      all: "All",
      fragrances: "Fragrances",
      fragrancePapers: "Fragrance Papers",
      candles: "Candles",
    },
    hero: {
      title: "MT. FUJI FRAGRANCE",
      subtitle: "Mt.Fuji Hinoki Extract Fragrance",
      description:
        "Born from the beautiful hinoki forests of Japan, a natural fragrance that heals the soul. The scent of hinoki, passed down through a millennium, brings deep relaxation and nature's blessings to your daily life.",
      cta: "View Hinoki Collection",
      imageAlt: "Beautiful landscape of hinoki forest",
    },
    footer: {
      quickLinks: "Quick Links",
      madeWith: "Made with Readdy",
    },
    orderConfirmation: {
      title: "Order Confirmation",
      thankYou: "Thank you for your order!",
      orderNumber: "Order Number",
      orderSummary: "Order Summary",
      deliveryInfo: "Delivery Information",
      pickupInfo: "Pickup Information",
    },
    contact: {
      heroTitle: "Contact Us",
      heroSubtitle: "We'd love to hear from you",
      getInTouch: "Get in Touch",
      intro:
        "Do you have any questions or inquiries about our products? Please feel free to contact us through any of the methods below.",
      ourStore: "Our Store",
      callUs: "Call Us",
      emailUs: "Email Us",
      followUs: "Follow Us",
      sendMessage: "Send us a Message",
      fields: {
        fullName: "Full Name *",
        email: "Email Address *",
        subject: "Subject *",
        message: "Message *",
      },
      placeholders: {
        fullName: "Enter your full name",
        email: "Enter your email",
        subject: "What's this about?",
        message: "Tell us how we can help you...",
      },
      submit: "SEND MESSAGE",
      turnstileUnavailable:
        "We couldn't load the verification check. Please reload the page, or email us at hello@yawnnap.com.",
      phoneHours: "Mon–Fri 9AM–6PM JST",
      charactersSuffix: "characters",
      addressMultiline: "42-31 Matsumoto, Fuji-shi,\nShizuoka, Japan",
      aria: {
        openInstagram: "Open Instagram",
        openX: "Open X (Twitter)",
      },
      alerts: {
        submittedTitle: "Thank you for your message!",
        submittedBody: "We will get back to you soon.",
      },
    },
    brandStory: {
      tagline: "HINOKI ESSENCE - Natural Fragrance from the Foot of Mt. Fuji",
      mainTitle: "Millennium Scent,",
      mainTitleLine2: "Nature's Blessing",
      intro:
        "Inspired by the serene forests at the foot of Mt. Fuji, this series captures the pure essence of Hinoki.Blending distilled Hinoki Water—rich with natural aroma—and elegant Fragrance Paper, it allows you to carry the calm and gentle scent of nature wherever you go.",
      description:
        "100% natural extracted water infused with aromatic components from Japanese Hinoki.Rich in minerals, it can be used in many ways—for spaces, skin, and hair. The natural Hinoki essence soothes the mind while gently purifying the air around you.",
      imageAlt: "Hinoki forest at the foot of Mt. Fuji",
      readMore: "Read More",
      showLess: "Show Less",
      effectsButton: "About Hinoki Effects",
      ourCommitment: {
        title: "Our Commitment",
        fragrancePaper: {
          title: "About Fragrance Paper",
          description:
            "Made primarily from wood-pulp–based biomass fabric, this eco-friendly sheet is infused with Hinoki aroma made in Japan. The cellulose and biodegradable PLA used in the material naturally break down under proper conditions, returning gently to the earth.",
        },
        hinokiWater: {
          title: "About Hinoki Water",
          description:
            "A 100% natural Hinoki extract water, drawn from the steam produced during the low-temperature drying of Hinoki wood grown at the foot of Mt. Fuji. Infused with trace aromatic components, it captures a refreshing coolness and the deep, grounding scent of a forest breeze.",
        },
        stats: {
          natural: {
            value: "100%",
            label: "Natural Ingredients",
          },
          origin: {
            value: "Mt. Fuji",
            label: "Direct from Source",
          },
        },
      },
      features: {
        domestic: {
          title: "100% Domestic Hinoki",
          description: "Using only carefully selected hinoki from Mt. Fuji",
        },
        eco: {
          title: "Eco-Friendly",
          description: "Biodegradable materials designed to return to nature",
        },
      },
    },
    hinokiEffects: {
      modal: {
        title: "Hinoki Effects & Features",
        subtitle:
          "Nature's blessings brought by hinoki grown at the foot of Mt. Fuji",
      },
      effectsTitle: "Main Effects of Hinoki",
      effects: [
        {
          name: "Relaxation & Refresh",
          description:
            "Works on the mind and brain, with sedative effects that calm the mind and tonic effects that uplift the mood",
        },
        {
          name: "Antibacterial & Deodorizing",
          description:
            "Excellent antibacterial and deodorizing properties keep spaces clean",
        },
        {
          name: "Insect Repellent & Purification",
          description:
            "Natural insect repellent effect safely protects your space",
        },
        {
          name: "Metabolism Boost",
          description:
            "Provides moisture, tightens cells, promotes metabolism and enhances vitality",
        },
      ],
      usageScenesTitle: "Usage Scenes",
      usageScenes: [
        "Carry in your bag",
        "Enjoy light and fragrance with candles",
        "Spray on mask for refreshment",
        "Hang as mobile to enjoy fragrance and interior simultaneously",
        "As refresh mist for rooms and cars",
        "Lightly spray on bedding and clothes",
      ],
      promise: {
        title: "Our Commitment",
        description:
          "Using 100% Mt.Fuji extract water extracted from steam generated during low-temperature drying of hinoki grown at the foot of Mt. Fuji. Rich in minerals and blended with 100% Mt.Fuji domestic hinoki aroma oil.",
        features: {
          natural: "100% Natural Ingredients",
          domestic: "Domestic Hinoki",
          eco: "Eco-Friendly",
        },
      },
      notice:
        "※As the raw material is natural wood, the fragrance may vary slightly depending on the harvesting season, weather, and condition of the wood. (Expiration period: approximately 1 year)",
    },
    testimonials: {
      title: "Customer Reviews",
      subtitle:
        "Real testimonials from customers experiencing the healing power of hinoki",
      honorific: "",
      location: "from",
      prevButton: "Previous testimonial",
      nextButton: "Next testimonial",
      dotButton: "Show testimonial",
      trustBadge: "100% Mt.Fuji Ingredients | Domestic Hinoki",
      imageAlt: "'s photo",
      items: [
        {
          name: "Joel Kim",
          location: "Australia",
          rating: 5,
          text: "I’ve always wanted to visit Mt. Fuji, but I haven’t had the chance yet. The moment I smelled this fresh hinoki scent, I felt as if I were standing at the foot of Mt. Fuji. Being able to enjoy such a distinctly Japanese fragrance at home feels truly luxurious. I’m so happy to experience the ‘scent of Japanese mountains’ for the first time.”",
        },
        {
          name: "Keiko Sato",
          location: "USA",
          rating: 4,
          text: "I love fragrances, so when I heard about the hinoki from Mt. Fuji, I wanted to try it. After smelling it, I felt inspired to visit Japan. It’s such a refreshing scent.",
        },
        {
          name: "Mariko Yamada",
          location: "Kyoto",
          rating: 5,
          text: "The scent of hinoki truly calms my mind. When I light it on tired evenings after work, I feel the healing as if I were at a hot spring inn.",
        },
      ],
    },
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.ja;
