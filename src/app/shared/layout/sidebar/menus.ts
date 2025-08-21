import { GlobalConstants } from "../../global-constants"

export const adminMenu=[
    {
        name:GlobalConstants.DASHBOARD,
        link:'/portal/admin/dashboard',
    },
    {
        name:GlobalConstants.REQUESTS,
        link:'/portal/admin/requests',
    },
]

export const orgAdminMenu=[
    {
        name:GlobalConstants.DASHBOARD,
        link:'/portal/org-admin/dashboard',
    },
    {
        name:GlobalConstants.TEAM_MANAGEMENT,
        link:'/portal/org-admin/members',
    },
    {
        name:GlobalConstants.TECH_TEAM,
        link:'/portal/org-admin/employees',
    },
    {
        name:GlobalConstants.PROJECTS,
        link:'/portal/org-admin/projects',
    },
    {
        name:GlobalConstants.CLIENTS,
        link:'/portal/org-admin/clients',
    },
    {
        name:GlobalConstants.VENDORS,
        link:'/portal/org-admin/vendors',
    },
    {
        name:GlobalConstants.CALENDAR,
        link:'/portal/org-admin/calendar',
    },
    {
        name:GlobalConstants.MY_ACTIVITIES,
        link:'/portal/org-admin/my-activities',
    },
    {
        name:GlobalConstants.INVOICE,
        link:'/portal/org-admin/invoices',
    },
   

    // {
    //     name:GlobalConstants.REPORTS,
    //     link:'/portal/org-admin/reports',
    // }
    // {
    //     name:GlobalConstants.EMPLOYEE_WORK_HISTORY,
    //     link:'/portal/org-admin/employee-work-history',
    // },
    
    // {
    //     name:'Profit Margin',
    //     link:'',
    // },
    // {
    //     name:'Reports',
    //     link:'',
    // },
    
]

export const hrMenu=[
    {
        name:GlobalConstants.DASHBOARD,
        link:'/portal/hr/dashboard',
    },
    {
        name:GlobalConstants.TEAM_MANAGEMENT,
        link:'/portal/hr/members',
    },
    {
        name:GlobalConstants.TECH_TEAM,
        link:'/portal/hr/employees',
    },
    // {
    //     name:'Seating Cost',
    //     link:'',
    // },
]

export const salesMenu=[
    {
        name:GlobalConstants.DASHBOARD,
        link:'/portal/sales/dashboard',
    },
    {
        name:GlobalConstants.TECH_TEAM,
        link:'/portal/sales/employees',
    },
    {
        name:GlobalConstants.PROJECTS,
        link:'/portal/sales/projects',
    },
    {
        name:GlobalConstants.CLIENTS,
        link:'/portal/sales/clients',
    },
    {
        name:GlobalConstants.VENDORS,
        link:'/portal/sales/vendors',
    },
    {
        name:GlobalConstants.CALENDAR,
        link:'/portal/sales/calendar',
    },
    {
        name:GlobalConstants.MY_ACTIVITIES,
        link:'/portal/sales/my-activities',
    },
]
