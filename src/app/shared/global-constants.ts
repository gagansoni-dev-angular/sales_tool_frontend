export class GlobalConstants{
    //Message
    public static readonly genericError:string = "Something went wrong. Please try again later";

    public static readonly unauthorized:string = "You are not authorised person to access this page";
 
    public static readonly productExistError:string = "Product already exist";

    public static readonly productAdded:string = "Product Added Successfully";

    //Ragex
    public static readonly nameRegex:string = "[a-zA-Z0-9 ]*";
    public static readonly emailRegex:string = "[A-Za-z0-9._%-]+@[A-Za-z0-9._%-]+\\.[a-z]{2,3}";
    public static readonly numberRegex:string = "^[e0-9]{10,10}$";

    public static readonly SEARCH_TIME = 400;

    
    //sidebar menus
    public static readonly DASHBOARD = 'Dashboard';
    public static readonly REQUESTS  = 'Requests';
    public static readonly TEAM_MANAGEMENT  = 'Team Management';
    public static readonly TECH_TEAM  = 'Tech Team';
    public static readonly PROJECTS  = 'Projects';
    public static readonly CLIENTS  = 'Clients';
    public static readonly EMPLOYEE_WORK_HISTORY  = 'Employee Work History';
    public static readonly CALENDAR = 'Activity Calendar';
    public static readonly MY_ACTIVITIES = 'My Activities';
    public static readonly ACTIVITIES = 'Activities';

    //variable
    public static readonly ADD = 'Add'
    public static readonly EDIT = 'Edit'
    public static readonly UPDATE = 'Update'
    public static readonly VIEW = 'View'
    public static readonly HIDE = 'Hide'
    public static readonly PASSWORD = 'Password'
    public static readonly PLEASE = 'Please'
    public static readonly ENTER = 'Enter'
    public static readonly PROJECT = 'Project'
    public static readonly error:string = "error";
    public static readonly SOMETHING_WENT_WRONG:string = "Something went wrong.";
    public static readonly PROJECT_ALREADY_EXISTS:string = "Project already exists.";
    public static readonly CLIENT_ALREADY_EXISTS:string = "Client already exists for this organization.";
    public static readonly TRANSACTION = 'Transaction'
    public static readonly ADD_TRANSACTION = ' Add Transaction'
    public static readonly CLIENT_NAME_IS_REQUIRED = ' Client name is required'





    
    public static readonly CONFIRM_ORG_REQUEST='confirm org request';
    public static readonly REJECT_ORG_REQUEST='Reject organization request.';
    public static readonly PLEASE_CONFIRM='Please confirm!';
    public static readonly WANT_TO_APPROVE_ORG='You want to approve organization request?';
    public static readonly SAVE='Save';
    public static readonly APPROVE='Approve';
    public static readonly REJECT='Reject';
    public static readonly CANCEL='Cancel';
    public static readonly ORG_DETAILS='Organization Details';
    public static readonly CONFIRM='Confirm';
    public static readonly NO_DATA_AVAILABLE='No data available';
    public static readonly ENTER_MESSAGE_TO_REJECT='Please enter your message to reject request';
    public static readonly ENTER_YOUR_MESSAGE='Enter your message.';
    public static readonly FILL_ALL_REQ_FIELDS = 'Please fill all required fields.';
    public static readonly FILL_EMAIL_PASSWORD = 'Please enter both the fields.';
    public static readonly NAME = 'Name';
    public static readonly COMPANY = 'Company';
    public static readonly DESIGNATION = 'Designation';
    public static readonly EMAIL = 'Email';
    public static readonly ADDRESS = 'Address';
    public static readonly ACCOUNT = 'Account';
    public static readonly ID = 'Id';
    public static readonly ACCOUNT_CONTACT_NUMBER = 'Account Contact Number';






    public static readonly CONTACT = 'Contact';
    public static readonly NUMBER = 'Number';
    public static readonly PERSON = 'Person';
    public static readonly ALTERNATIVE = 'Alternative';
    public static readonly INVOICES = 'Invoices';
    public static readonly INVOICE = 'Invoice';
    public static readonly STATUS = 'Status';
    public static readonly DESCRIPTION = 'Description';
    public static readonly ROLE = 'Role';
    public static readonly EMAIL_PASS_INCORRECT = 'Username/Password is incorrect!';
    public static readonly USER_IS_UNAUTHORIZED = 'You are not an authorized user.';
    public static readonly IS_REQUIRED = 'is required';
    public static readonly REQUIRED = 'Required';
    public static readonly MEMBER = 'Member';
    public static readonly MEMBES = 'Members';
    public static readonly MEMBER_S = "Member's";
    public static readonly EMPLOYEE = 'Employee';
    public static readonly EMPLOYEES = 'Employees';
    public static readonly CODE = 'Code';
    public static readonly SALARY = 'Salary'
    public static readonly EXPERIENCE = 'Experience'
    public static readonly SKILLSET = 'Skill Set'
    public static readonly IS_ACTIVE = 'Is Active'
    public static readonly ACTIVE = 'Active'
    public static readonly INACTIVE = 'Inactive'
    public static readonly NOT = 'Not'
    public static readonly ACTION = 'Action'
    public static readonly DISABLED = 'Disabled'
    public static readonly BACK = 'Back';
    public static readonly SRNO = 'Sr.No.';
    public static readonly UPLOAD = 'Upload';
    public static readonly FILE = 'File';
    public static readonly CLIENT = 'Client';
    public static readonly TYPE = 'Type';
    public static readonly LEADBY = 'Lead By';
    public static readonly SELECT = 'Select';
    public static readonly SELECTED = 'Selected';
    public static readonly WORKING = 'Working';
    public static readonly MANAGEDBY = 'Managed By';
    public static readonly REMOVE = 'Remove';
    public static readonly SEATING = 'Seating';
    public static readonly OTHER = 'Other';
    public static readonly COST = 'Cost';
    public static readonly CLIENT_RATE = 'Client Rate';
    public static readonly WORKING_STATUS = 'Working Status';
    public static readonly START = 'Start';
    public static readonly END = 'End';
    public static readonly DATE = 'Date';
    public static readonly JOINING = 'Joining';
    public static readonly IS_TAX_APPLICABLE = 'Is tax applicable';
    public static readonly TAX = 'Tax';
    public static readonly AMOUNT = 'Amount';
    public static readonly PROFIT = 'Profit';
    public static readonly STATUS_WORKING = 'WORKING';
    public static readonly STATUS_STOPPED = 'STOPPED';
    public static readonly UNABLE_TO_FIND_PROFILE = 'Unable to find user profile';
    public static readonly SEARCH = 'Search';
    public static readonly WORK_HISTORY = 'Work History';
    public static readonly DISABLE_USER = 'Disable User';
    public static readonly WANT_TO_DISABLE_USER = 'Do you want to disable this user?';
    public static readonly WANT_TO_ENABLE_USER = 'Do you want to enable this user?';
    public static readonly WANT_TO_DISABLE_EMPLOYEE = 'Do you want to disable this employee?';
    public static readonly WANT_TO_ENABLE_EMPLOYEE = 'Do you want to enable this employee?';
    public static readonly DELETE  = 'Delete';
    public static readonly PLEASE_SELECT_DATES  = 'Please select dates.';
    public static readonly DATE_FROM  = 'Date from';
    public static readonly TO_DATE  = 'To Date';
    public static readonly SEARCH_BY  = 'Search by ';
    public static readonly DATE_HINT  = 'DD/MM/YYYY';
    public static readonly YOU_WANT_UPDATE  = 'Do you want to update this';
    public static readonly YOU_WANT_DELETE  = 'Do you want to delete this';
    public static readonly OFF  = 'Off';
    public static readonly FIXED_BUDGET_PROJECT  = 'FIXED BUDGET';
    public static readonly CONTRACT_PROJECT  = 'CONTRACT';
    public static readonly BUDGET  = 'Budget';
    public static readonly EXPECTED  = 'Expected';
    public static readonly MINIMUM  = 'Minimum';
    public static readonly ACTUAL  = 'Actual';
    public static readonly CHOOSE_CORRECT_DATES  = 'Please choose correct dates.';
    public static readonly CLEAR_SEARCH  = 'Clear search';
    public static readonly GST  = 'GST';
    public static readonly TAN  = 'TAN';
    public static readonly PAN  = 'PAN';
    public static readonly DIGITS_ONLY  = 'Digits only';
    public static readonly PLEASE_ENTER_VALID_EMAIL  = 'Please enter a valid Email Address';
    public static readonly CITY  = 'City';
    public static readonly STATE  = 'State';
    public static readonly ZIPCODE  = 'Zipcode';
    public static readonly EMP_FILE='emp file';
    public static readonly DOWNLOAD='Download';
    public static readonly MONTS = 'Months';
    public static readonly PREVIOUS = 'Previous';
    public static readonly NEXT = 'Next';
    public static readonly MONTH = 'Month';
    public static readonly TOTAL = 'Total';
    public static readonly PAID = 'Paid';
    public static readonly EFFORTS = 'Efforts';
    public static readonly PROFILEURL = 'Profile URL';
    public static readonly OPEN = 'Open';
    public static readonly TO = 'To';
    public static readonly SESSION_EXPIRED = 'Session Expired.';
    public static readonly LOGIN_AGAIN = 'Please login again.';
    public static readonly CONNECT_TO_INTERNET = 'Please connect to internet.';
    public static readonly SAMPLE = 'Sample';
    public static readonly VENDORS = 'Vendors';
    public static readonly VENDOR = 'Vendor';
    public static readonly CATEGORY = 'Category';

    public static readonly INDIVIDUAL = 'Individual';
    public static readonly AGENCY = 'Agency';


    public static readonly AVAILABLE = 'Available';
    public static readonly ENTER_SKILLSET_AND_PRESS = 'Enter skill name and press Enter/Select from dropdown';
    public static readonly WORK = 'Work';
    public static readonly CORE_SKILL = 'Core Skill';
    public static readonly ACTIVITY = 'Activity';
    public static readonly TIME = 'Time';
    public static readonly ACTIVITY_TYPES = ['CLIENT_INTERVIEW', 'CLIENT_MEETING']
    public static readonly ACTIVITY_STATUSES = ['NEW', 'COMPLETE', 'CANCELLED', 'POSTPONE']
    public static readonly BACKGROUND = 'Background';
    public static readonly TEXT = 'Text';
    public static readonly COLOR = 'Colour';
    public static readonly NOTES = 'Notes';
    public static readonly DETAILS = 'Details';
    public static readonly CREATEDBY = 'Created By';
    public static readonly FEEDBACK = 'Feedback';
    public static readonly REPORTS = 'Reports';
    public static readonly EXPENSES = 'Expenses';
    public static readonly INCOME = 'Income';
    public static readonly DURATION = 'Duration';
    public static readonly RESOURCES = 'Resources';
    public static readonly RESOURCE = 'Resource';
    public static readonly SOURCE = 'Source';
    public static readonly DUE = 'Due';
    public static readonly REMAINING = 'Remaining';
    public static readonly PENDING = 'PENDING';
    public static readonly FULLY_PAID = 'FULLY_PAID';
    public static readonly PARTIALLY_PAID = 'PARTIALLY_PAID';
    public static readonly CANCELLED = 'CANCELLED';
    public static readonly COMMENT = 'Comment';
    public static readonly FILTER = 'Filter';
    public static readonly RESIGNATION = 'Resignation';
    public static readonly RELIEVING = 'Relieving';
    public static readonly INVOICE_STATUSES = [GlobalConstants.PENDING, GlobalConstants.FULLY_PAID, GlobalConstants.PARTIALLY_PAID, GlobalConstants.CANCELLED];
    public static readonly PAYMENT = 'Payment';
    public static readonly MODE = 'Mode';
    public static readonly REFERENCE = 'Reference';
    public static readonly TDS = 'TDS%';
    public static readonly ONBOARD = 'ONBOARD';
    public static readonly STOPPED = 'STOPPED';
    public static readonly BLOCKED = 'BLOCKED';

    public static readonly START_DATE = 'Start Date';
    public static readonly END_DATE = 'End Date';
    public static readonly APPLICATION_SETTING = 'Application Setting';








}
