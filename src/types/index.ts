export interface EMIScheduleItem {
    month: number
    payment: number
    principal: number
    interest: number
    balance: number
}

export interface EMIResult {
    monthlyEMI: number
    totalAmount: number
    totalInterest: number
    schedule: EMIScheduleItem[]
}

export interface CalorieResult {
    bmr: number
    tdee: number
    sedentary: number
    light: number
    moderate: number
    active: number
    veryActive: number
    goals: {
        maintain: number
        mildWeightLoss: number
        weightLoss: number
        extremeWeightLoss: number
        mildWeightGain: number
        weightGain: number
        extremeWeightGain: number
    }
    macros: {
        protein: { min: number; max: number }
        fat: { min: number; max: number }
        carbs: { min: number; max: number }
    }
}

export interface Tool {
    id: string;
    name: string;
    description: string;
    href: string;
    category: string;
}

export interface BlogImage {
    src: string;
    alt?: string;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    author: string;
    content: string;
    tags: string[];
    readTime?: number;
    image?: string | BlogImage;
}

export interface BlogCardProps {
    post: BlogPost;
}
