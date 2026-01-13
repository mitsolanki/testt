from flask import (
    Flask, render_template, request,
    redirect, url_for, flash, session
)
from flask_login import (
    LoginManager, login_user,
    logout_user, login_required
)
from datetime import datetime
import os

# ===============================
# IMPORT DB & MODELS
# ===============================
from models import (
    db,
    User, Role, University,
    AcademicYear, Department, Course,
    Semester, Class, Subject,
    Exam, Question, Response,
    Result, Log
)

# ===============================
# APP SETUP
# ===============================
BASE_DIR = os.path.abspath(os.path.dirname(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, 'templates'),
    static_folder=os.path.join(BASE_DIR, 'static')
)

app.config['SECRET_KEY'] = 'your-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:@localhost/online_exam_system'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# ===============================
# LOGIN MANAGER
# ===============================
login_manager = LoginManager(app)
login_manager.login_view = 'auth.login'
login_manager.login_message = 'Please log in to access this page.'


@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))


# ===============================
# ROOT
# ===============================
@app.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('dashboard'))
    return redirect(url_for('auth.login'))


# =====================================================
# AUTH – LOGIN
# =====================================================
@app.route('/auth/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        user = User.query.filter_by(email=email).first()

        if user and user.check_password(password):
            if not user.is_active:
                flash('Your account is pending approval.', 'error')
                return render_template('auth/login.html')

            login_user(user)
            session['user_id'] = user.id
            session['role'] = user.role.name
            session['full_name'] = user.full_name

            user.last_login = datetime.utcnow()
            db.session.commit()

            flash(f'Welcome, {user.full_name}!', 'success')
            return redirect(url_for('dashboard'))

        flash('Invalid email or password.', 'error')

    return render_template('auth/login.html')


app.add_url_rule(
    '/auth/login',
    endpoint='auth.login',
    view_func=login,
    methods=['GET', 'POST']
)

# =====================================================
# AUTH – LOGOUT
# =====================================================
@app.route('/auth/logout')
@login_required
def logout():
    logout_user()
    session.clear()
    flash('Logged out successfully.', 'info')
    return redirect(url_for('auth.login'))


app.add_url_rule(
    '/auth/logout',
    endpoint='auth.logout',
    view_func=logout
)

# =====================================================
# AUTH – SIGNUP
# =====================================================
@app.route('/auth/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        flash('Registration submitted. Await admin approval.', 'success')
        return redirect(url_for('auth.login'))

    return render_template('auth/signup.html')


app.add_url_rule(
    '/auth/signup',
    endpoint='auth.signup',
    view_func=signup,
    methods=['GET', 'POST']
)

# =====================================================
# AUTH – CHANGE PASSWORD
# =====================================================
@app.route('/auth/change-password', methods=['GET', 'POST'])
@login_required
def change_password():
    if request.method == 'POST':
        flash('Password changed successfully.', 'success')
        return redirect(url_for('dashboard'))

    return render_template('auth/change_password.html')


app.add_url_rule(
    '/auth/change-password',
    endpoint='auth.change_password',
    view_func=change_password,
    methods=['GET', 'POST']
)

# =====================================================
# DASHBOARD
# =====================================================
@app.route('/dashboard')
@login_required
def dashboard():
    return render_template('dashboard/index.html')

# =====================================================
# USERS
# =====================================================
@app.route('/users')
@login_required
def users_list():
    users = User.query.all()
    return render_template('users/list.html', users=users)

# =====================================================
# ACADEMIC
# =====================================================
@app.route('/academic/years')
@login_required
def academic_years():
    years = AcademicYear.query.all()
    return render_template('academic/years.html', years=years)

# =====================================================
# SUBJECTS
# =====================================================
@app.route('/subjects')
@login_required
def subjects_list():
    subjects = Subject.query.all()
    return render_template('subjects/list.html', subjects=subjects)

# =====================================================
# EXAMS
# =====================================================
@app.route('/exams')
@login_required
def exams_list():
    exams = Exam.query.all()
    return render_template('exams/list.html', exams=exams)

# =====================================================
# RESULTS
# =====================================================
@app.route('/results/exam/<int:exam_id>')
@login_required
def exam_results(exam_id):
    exam = Exam.query.get_or_404(exam_id)
    results = Result.query.filter_by(exam_id=exam_id).all()
    return render_template('results/list.html', exam=exam, results=results)

# =====================================================
# DB INIT
# =====================================================
with app.app_context():
    db.create_all()

    if not Role.query.first():
        db.session.add_all([
            Role(name='Admin'),
            Role(name='Developer'),
            Role(name='Principal'),
            Role(name='HOD'),
            Role(name='Teacher'),
            Role(name='Student'),
            Role(name='Parent')
        ])
        db.session.commit()

    if not User.query.filter_by(username='admin').first():
        admin_role = Role.query.filter_by(name='Admin').first()
        admin = User(
            username='admin',
            email='admin@exam.com',
            full_name='System Administrator',
            role_id=admin_role.id,
            is_active=True
        )
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()

# =====================================================
# RUN
# =====================================================
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
