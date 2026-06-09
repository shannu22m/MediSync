import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.svg'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS, MD',
        experience: '4 Years',
        phone: '(415) 555-0101',
        about: 'Dr. Richard James is a dedicated general physician with 4 years of experience providing comprehensive primary care. He specializes in preventive medicine, chronic disease management, and early diagnosis, ensuring every patient receives personalized, evidence-based treatment plans.',
        fees: 50,
        address: {
            line1: '2340 Market Street, Suite 101',
            line2: 'San Francisco, CA 94114'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS, MS (OBG)',
        experience: '3 Years',
        phone: '(212) 555-0187',
        about: 'Dr. Emily Larson is a compassionate gynecologist committed to women\'s health through all life stages. With expertise in prenatal care, reproductive health, and minimally invasive gynecological procedures, she provides a safe and supportive environment for all her patients.',
        fees: 60,
        address: {
            line1: '810 Park Avenue, Suite 5B',
            line2: 'New York, NY 10021'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS, MD (Derm)',
        experience: '1 Year',
        phone: '(312) 555-0234',
        about: 'Dr. Sarah Patel is a skilled dermatologist specializing in medical and cosmetic skin treatments. She is passionate about skin health, treating conditions from acne and eczema to advanced skin cancer screenings using the latest dermatoscopic techniques.',
        fees: 30,
        address: {
            line1: '455 N. Michigan Avenue, Floor 12',
            line2: 'Chicago, IL 60611'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS, DCH',
        experience: '2 Years',
        phone: '(713) 555-0312',
        about: 'Dr. Christopher Lee is a warm and attentive pediatrician dedicated to the health and well-being of children from newborns to adolescents. He focuses on developmental milestones, vaccination schedules, and building lasting trust with young patients and their families.',
        fees: 40,
        address: {
            line1: '3200 Main Street, Suite 204',
            line2: 'Houston, TX 77002'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS, DM (Neurology)',
        experience: '4 Years',
        phone: '(602) 555-0478',
        about: 'Dr. Jennifer Garcia is a board-certified neurologist with expertise in headache disorders, epilepsy, and neurodegenerative diseases. She combines rigorous clinical evaluation with the latest neuroimaging technologies to deliver precise, effective neurological care.',
        fees: 50,
        address: {
            line1: '1920 E Camelback Rd, Suite 300',
            line2: 'Phoenix, AZ 85016'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS, DNB (Neurology)',
        experience: '4 Years',
        phone: '(206) 555-0561',
        about: 'Dr. Andrew Williams is a highly regarded neurologist focusing on movement disorders, multiple sclerosis, and cognitive decline. He is known for his patient-centered approach and dedication to translating complex neurological conditions into understandable care plans.',
        fees: 50,
        address: {
            line1: '701 Pike Street, Suite 1400',
            line2: 'Seattle, WA 98101'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS, FCGP',
        experience: '4 Years',
        phone: '(617) 555-0622',
        about: 'Dr. Christopher Davis is a trusted family physician offering comprehensive care for patients of all ages. His practice emphasizes lifestyle counseling, routine health screenings, and effective management of both acute illnesses and chronic conditions.',
        fees: 50,
        address: {
            line1: '100 Cambridge St, Suite 1500',
            line2: 'Boston, MA 02114'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS, FRCOG',
        experience: '3 Years',
        phone: '(305) 555-0745',
        about: 'Dr. Timothy White is a respected gynecologist specializing in high-risk pregnancies, fertility consultations, and complex gynecological surgeries. He is dedicated to providing holistic women\'s health services within a compassionate and inclusive environment.',
        fees: 60,
        address: {
            line1: '1400 NW 12th Avenue, Floor 7',
            line2: 'Miami, FL 33136'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS, MD (Derm)',
        experience: '1 Year',
        phone: '(619) 555-0813',
        about: 'Dr. Ava Mitchell is a rising dermatology specialist focused on inflammatory skin conditions, pediatric dermatology, and skin allergy testing. She brings a fresh perspective backed by the latest clinical research to every patient encounter.',
        fees: 30,
        address: {
            line1: '4275 Executive Square, Suite 800',
            line2: 'San Diego, CA 92037'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS, MD (Pediatrics)',
        experience: '2 Years',
        phone: '(503) 555-0934',
        about: 'Dr. Jeffrey King is an enthusiastic pediatrician who prioritizes building healthy habits from an early age. His expertise covers childhood immunizations, nutritional guidance, behavioral health assessments, and managing common childhood illnesses with minimal interventions.',
        fees: 40,
        address: {
            line1: '7000 SW Hampton St, Suite 220',
            line2: 'Portland, OR 97223'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS, MD (Neurology)',
        experience: '4 Years',
        phone: '(512) 555-1047',
        about: 'Dr. Zoe Kelly is an innovative neurologist specializing in neuro-rehabilitation and traumatic brain injury management. She leverages multidisciplinary approaches to restore function and quality of life for patients with complex neurological conditions.',
        fees: 50,
        address: {
            line1: '2105 Woodward St, Suite 400',
            line2: 'Austin, TX 78744'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS, DM (Neurology)',
        experience: '4 Years',
        phone: '(404) 555-1123',
        about: 'Dr. Patrick Harris is a clinical neurologist with special interest in stroke prevention, memory clinics, and neuromuscular diseases. He is committed to early intervention strategies that significantly improve patient outcomes and neurological recovery.',
        fees: 50,
        address: {
            line1: '3280 Howell Mill Rd NW, Suite 101',
            line2: 'Atlanta, GA 30327'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS, MD',
        experience: '4 Years',
        phone: '(720) 555-1256',
        about: 'Dr. Chloe Evans is a compassionate primary care physician who believes in holistic health management. She specializes in women\'s primary care, mental health integration, and managing lifestyle-related chronic diseases with a focus on patient education and empowerment.',
        fees: 50,
        address: {
            line1: '1600 Glenarm Place, Suite 510',
            line2: 'Denver, CO 80203'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS, MS (OBG)',
        experience: '3 Years',
        phone: '(702) 555-1389',
        about: 'Dr. Ryan Martinez is a highly skilled gynecologist offering specialized care in endometriosis, PCOS management, and advanced laparoscopic surgeries. He emphasizes open communication and individualized treatment plans tailored to each patient\'s unique needs.',
        fees: 60,
        address: {
            line1: '3770 Howard Hughes Pkwy, Suite 300',
            line2: 'Las Vegas, NV 89169'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS, FAAD',
        experience: '1 Year',
        phone: '(615) 555-1467',
        about: 'Dr. Amelia Hill is a board-eligible dermatologist with a passion for cosmetic and restorative dermatology. She offers expertise in laser treatments, anti-aging therapies, and comprehensive management of challenging skin conditions with a gentle, patient-first approach.',
        fees: 30,
        address: {
            line1: '2000 Church Street, Suite 201',
            line2: 'Nashville, TN 37203'
        }
    },
]